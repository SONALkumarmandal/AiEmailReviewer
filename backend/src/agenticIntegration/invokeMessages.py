from langchain.messages import HumanMessage,SystemMessage

messages = [
    SystemMessage(content="You are a professional email writter help me write email summary"),
    HumanMessage(content="Help me write a concise summary of the email provided mentioning important dates, events and details. summarize within 50 words")
]