from app.ai.agent import run_agent

print(run_agent("log doctor visit"))

print(run_agent("edit interaction"))

print(run_agent(
    "summary Doctor was interested in the new diabetes medicine and requested sample packs."
))
print(run_agent(
    "follow Doctor requested product samples and wants another meeting next week."
))
print(run_agent("profile Dr Rao"))