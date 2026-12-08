from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langchain.messages import HumanMessage, SystemMessage
from ..agenticIntegration.runner import model, model_with_structure
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health():
    return {
        "response" : "Ok",
        "message" : "Server is runnning ..."
    }

@app.get("/api/summarize")
async def summarizeApi(payload:str):
    response = await model.ainvoke([
        SystemMessage(
            content=(
                "Summarize the email in no more than 50 words. Include important dates, "
                "events, details, and requested actions. Return only the summary."
            )
        ),
        HumanMessage(content=payload),
    ])
    return {
        "response": "Ok",
        "message": response.content,
    }


@app.get("/api/replayMail")
async def replyMailApi(payload: str):
    response = await model_with_structure.ainvoke([
        SystemMessage(
            content=(
                "Write a clear, concise email reply. "
                "Use the supplied email to determine the reply's recipient and subject. "
                "Do not invent email addresses, facts, or commitments; use an empty string "
                "for an address that cannot be determined. Return one valid JSON object "
                "with exactly these string fields: From, To, Subject, and Content."
            )
        ),
        HumanMessage(content=payload),
    ])
    print(response.model_dump())
    return {
        "response": "Ok",
        "message": response.model_dump(),
    }

