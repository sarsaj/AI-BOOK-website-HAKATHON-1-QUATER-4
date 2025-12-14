---
sidebar_position: 3
title: Cognitive Planning (LLM)
---

# Cognitive Planning with specific LLMs

Once we have the text "Please bring me the apple", how does the robot know what to do? It needs a **Cognitive Planner**.

We treat the LLM as a logical reasoning engine that outputs **structured JSON**.

## Prompt Engineering

The secret sauce is the **System Prompt**. We must strictly define the robot's capabilities using an API-like syntax.

### The System Prompt

```text
You are a home service robot. 
You can only perform the following functions:
1. navigate_to(location_name: str)
2. pick_object(object_name: str)
3. place_object(location_name: str)
4. say(text: str)

Rules:
- You must output ONLY a valid JSON list of actions.
- Do not explain your reasoning.
- If the request is impossible, say("I cannot do that").
```

### Example Interaction

**User**: "I'm hungry, get me a fruit from the kitchen."

**LLM Output**:
```json
[
  {"function": "say", "args": ["Sure, heading to the kitchen."]},
  {"function": "navigate_to", "args": ["kitchen"]},
  {"function": "pick_object", "args": ["apple"]},
  {"function": "navigate_to", "args": ["user_location"]},
  {"function": "place_object", "args": ["table"]},
  {"function": "say", "args": ["Here is your apple."]}
]
```

## The Execution Node

A simple Python node subscribes to `/human_command`, calls the LLM API, parses the JSON, and executes the ROS 2 actions sequentially.

```python
import json
# ... imports ...

def llm_callback(self, msg):
    command = msg.data
    response = call_llm_api(system_prompt, command)
    
    try:
        actions = json.loads(response)
        for action in actions:
            self.execute_ros_action(action)
    except ValueError:
        self.get_logger().error("LLM returned invalid JSON")
```

:::tip
**Safety Layer**: Never run LLM code directly. Always parse it into predefined, safe functions. If the LLM generates `os.system('rm -rf /')`, your parser should simply ignore it because it's not in the allowed function list.
:::
