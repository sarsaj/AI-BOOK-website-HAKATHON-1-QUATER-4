---
sidebar_position: 1
title: 'Capstone: The Autonomous Humanoid'
---

# Capstone: The Autonomous Humanoid

Welcome to the final chapter. We have built the Nervous System (ROS 2), the Body (URDF), the Simulation (Gazebo), the Brain (Isaac), and the Mind (VLA).

Now, we bring them all together to create **The Autonomous Humanoid**.

## The Mission: "The Red Mug"

**Scenario**: You are sitting on the sofa. You left your coffee in the kitchen. You are too tired to get up.

**Command**: "Robot, go get my red mug from the kitchen table."

**Requirements**:
1.  **Understand**: Parse "get red mug" + "kitchen table".
2.  **Plan**: Navigate to kitchen -> Find Mug -> Pick Mug -> Navigate to Sofa -> Place Mug.
3.  **Execute**: Move the base and arm without colliding with walls or spilling the coffee.

## The Stack

This project uses every tool we've learned:
- **Middleware**: ROS 2 Humble.
- **Simulation**: Gazebo (Physics) + Rviz2 (Visualization).
- **Navigation**: Nav2 (MPPI Controller).
- **Manipulation**: MoveIt 2 (Arm trajectory planning).
- **AI**: OpenAI Whisper (Voice) + GPT-4 (Planning).

## Prerequisites

Ensure you have the full dependencies installed:
```bash
sudo apt install ros-humble-desktop
sudo apt install ros-humble-moveit ros-humble-nav2-simple-commander
pip install openai-whisper
```
