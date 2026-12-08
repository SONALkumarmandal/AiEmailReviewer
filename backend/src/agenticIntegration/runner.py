from pathlib import Path

from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from pydantic import BaseModel, Field

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


class ReplyEmailStructure(BaseModel):
    From: str = Field(description="The email address of the person replying, if provided")
    To: str = Field(description="The email address of the original sender, if provided")
    Subject: str = Field(description="The subject line for the reply")
    Content: str = Field(description="The reply email content")


model = init_chat_model("groq:qwen/qwen3.8-27b")
model_with_structure = model.with_structured_output(
    ReplyEmailStructure,
    method="json_mode",
)
