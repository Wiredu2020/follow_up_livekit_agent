from dotenv import load_dotenv
import asyncio
import logging
from livekit.agents import (
    Agent,
    AgentSession,
    AutoSubscribe,
    RoomInputOptions,
    JobContext,
    RoomOutputOptions,
    StopResponse,
    WorkerOptions,
    cli,
    llm,
)
from livekit.plugins import (
    openai,
    cartesia,
    deepgram,
    elevenlabs,
    noise_cancellation,
    silero 
)
import os
# from livekit.plugins.turn_detector.multilingual import Multilingual
logger = logging.getLogger("Medirevs")
load_dotenv()

instructions1 = os.getenv("INSTRUCTIONS")
greetings = os.getenv("GREETINGS")

class Assistant(Agent):
    def __init__ (self) -> None:
        super().__init__(instructions= instructions1)
        
async def entrypoint(ctx: JobContext):
    #logger.info("Idle detected. Waiting 5 minutes before stopping session...")
    # await asyncio.sleep(300)  # 5 import asynciominutes
    # await session.stop(reason="No user response after 5 minutes.")

    logger.info(f"{greetings} {ctx.room.name}")
    await ctx.connect()
    session =AgentSession( 
        stt= openai.STT(),
        llm= openai.LLM(model= "gpt-4o-mini"),
        tts= elevenlabs.TTS(),
        vad = silero.VAD.load(),
        # turn_detection= MultilingualModel()

    )

   
    # 2. Now start the session (room is already connected)
    await session.start(
        room=ctx.room,
        agent=Assistant(),
        room_input_options=RoomInputOptions(
            noise_cancellation= noise_cancellation.BVC(),
        )
    )

    # 3. Generate welcome message
    await session.generate_reply(
        instructions="Greet the user with! 'Welcome to Medirev, I am your assistant chatbot' and enquire about how their prescription is going."
    )
    # await session.speak(
    # "Welcome to Medirev, I am your assistant chatbot. How is your prescription going?"
    #     )


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint))