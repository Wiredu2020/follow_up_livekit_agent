from dotenv import load_dotenv
import asyncio
import logging
from livekit.agents import (
    Agent,
    AgentSession,
    RoomInputOptions,
    JobContext,
    WorkerOptions,
    cli,
)
from livekit.plugins import (
    elevenlabs,
    noise_cancellation,
    silero,
    groq,
)
import os

logger = logging.getLogger("Medirevs")
load_dotenv()

INSTRUCTIONS = os.getenv("INSTRUCTIONS", """
You are Medirev, a helpful AI assistant communicating via voice to follow up on a patient's medication.
Be warm, professional, and empathetic. Listen carefully and respond naturally.
If the patient says goodbye or indicates they want to end the call, say goodbye warmly and end the session.
""")

GREETINGS = os.getenv("GREETINGS", "Welcome to Medirev!")
LAST_INSTRUCTION = os.getenv("LAST_INSTRUCTION", "Greet the user warmly and enquire about how their prescription is going.")


class Assistant(Agent):
    def __init__(self, session_ref=None) -> None:
        super().__init__(
            instructions=INSTRUCTIONS
        )
        self._session_ref = session_ref

    async def on_enter(self):
        """Called when the agent enters the room."""
        logger.info("Agent entered the room, ready to assist.")

    async def on_user_turn_completed(self, _turn_ctx, new_message):
        """Called after the user finishes speaking. Check for goodbye intent."""
        user_text = new_message.text_content.lower() if new_message.text_content else ""

        goodbye_phrases = ["goodbye", "bye", "end call", "hang up", "that's all", "thank you bye", "thanks bye"]

        if any(phrase in user_text for phrase in goodbye_phrases):
            logger.info("User indicated end of conversation. Preparing to close session.")
            if self._session_ref:
                await asyncio.sleep(3)
                await self._session_ref.aclose()
        
async def entrypoint(ctx: JobContext):
    logger.info(f"Medirevs AI-assistant starting, room: {ctx.room.name}")
    await ctx.connect()

    # Create the session with Groq LLM and noise-robust configuration
    session = AgentSession(
        stt=groq.STT(
            model="whisper-large-v3-turbo",
            language="en",
        ),
        llm=groq.LLM(
            model="moonshotai/kimi-k2-instruct-0905",
            temperature=0.6,
            max_completion_tokens=4096,
            top_p=1,
        ),
        tts=elevenlabs.TTS(
            voice_id="JBFqnCBsd6RMkjVDRZzb",
            model="eleven_turbo_v2_5",
        ),
        vad=silero.VAD.load(
            min_speech_duration=0.1,
            min_silence_duration=0.5,
        ),
    )

    # Create assistant with session reference for call ending
    assistant = Assistant(session_ref=session)

    # Start the session with noise cancellation enabled
    await session.start(
        room=ctx.room,
        agent=assistant,
        room_input_options=RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC(),
        ),
    )

    # Generate welcome greeting immediately when agent joins
    await session.generate_reply(
        instructions=LAST_INSTRUCTION,
    )

    # Set up idle timeout to end call if no activity
    async def idle_monitor():
        idle_timeout = 120  # 2 minutes of silence
        while True:
            await asyncio.sleep(idle_timeout)
            if session.state == "idle":
                logger.info("Session idle for too long. Ending call.")
                await session.generate_reply(
                    instructions="Politely inform the user that you haven't heard from them and ask if they're still there. If there's no response after this, you'll end the call."
                )
                await asyncio.sleep(30)
                if session.state == "idle":
                    await session.aclose()
                    break

    asyncio.create_task(idle_monitor())


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint))