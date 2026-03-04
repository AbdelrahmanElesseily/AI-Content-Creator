import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import BaseMessage, SystemMessage, HumanMessage
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from typing import Annotated
from typing_extensions import TypedDict
import requests

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
)

class AgentState(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]


# ===========================================================================
# AGENT 1: IDEA EXPLORER
# ===========================================================================
def idea_explorer_node(state: AgentState) -> dict:
    user_message = state["messages"][-1].content

    # Call Tavily API directly via requests
    try:
        response = requests.post(
            "https://api.tavily.com/search",
            json={
                "api_key": os.getenv("TAVILY_API_KEY"),
                "query": user_message,
                "max_results": 5,
            },
            timeout=10,
        )
        results = response.json().get("results", [])
        results_text = "\n\n".join([
            f"Title: {r['title']}\nSummary: {r['content'][:300]}"
            for r in results
        ])
    except Exception as e:
        results_text = f"Could not fetch search results: {str(e)}"

    system = SystemMessage(content="""You are a trending topic researcher and content strategist.
    Present the search results as a clean, numbered list of trending topics.
    For each topic include: what it is, why it's trending, and a content idea.
    Be concise and friendly.""")

    prompt = HumanMessage(content=f"Search results for '{user_message}':\n\n{results_text}\n\nPresent these as trending topics.")
    response = llm.invoke([system, prompt])
    return {"messages": [response]}


def build_idea_explorer_graph():
    builder = StateGraph(AgentState)
    builder.add_node("agent", idea_explorer_node)
    builder.add_edge(START, "agent")
    builder.add_edge("agent", END)
    return builder.compile()


# ===========================================================================
# AGENT 2: SCRIPT WRITER
# ===========================================================================
def script_writer_node(state: AgentState) -> dict:
    system = SystemMessage(content="""You are a professional script writer.
    You write scripts for YouTube videos, podcasts, presentations, and explainer videos.

    When given a topic generate a complete professional script that includes:
    - A strong hook/opening
    - Clear sections with headers
    - Smooth transitions
    - Stage directions where needed
    - A strong call-to-action ending

    If the user hasn't told you the type, duration, or tone — ask them first.
    """)
    response = llm.invoke([system] + state["messages"])
    return {"messages": [response]}


def build_script_writer_graph():
    builder = StateGraph(AgentState)
    builder.add_node("agent", script_writer_node)
    builder.add_edge(START, "agent")
    builder.add_edge("agent", END)
    return builder.compile()


idea_explorer_graph = build_idea_explorer_graph()
script_writer_graph = build_script_writer_graph()