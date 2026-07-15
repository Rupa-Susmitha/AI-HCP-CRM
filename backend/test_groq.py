from app.ai.llm import llm

response = llm.invoke(
    "Summarize: Doctor was interested in the new diabetes medicine and requested sample packs."
)

print(response.content)