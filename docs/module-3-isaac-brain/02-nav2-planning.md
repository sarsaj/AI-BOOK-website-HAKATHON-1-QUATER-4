---
sidebar_position: 3
title: Path Planning (Nav2)
---

# Path Planning with Nav2

Knowing *where* you are (SLAM) is useless if you don't know *how* to get to the goal. **Nav2** is the industry standard navigation stack for ROS 2.

## The Architecture

Nav2 is a tree of Behavior Trees. Ideally, it breaks down into:

1.  **Global Planner**: Looks at the static map. "I need to go from the Kitchen to the Bedroom." It finds a path through the hallways using algorithms like **A* (A-Star)** or **Dijkstra**.
2.  **Local Planner (Controller)**: Looks at the live sensors. "There is a cat in front of me!" It calculates immediate velocity commands (`cmd_vel`) to follow the global path while avoiding dynamic obstacles.

## Costmaps

A collision map is represented as a **Costmap**.
- **0**: Free space.
- **100**: Lethal obstacle (Wall).
- **255**: Unknown space.

We usually have two costmaps:
- `global_costmap`: Static map from SLAM.
- `local_costmap`: Rolling window around the robot built from live sensor data.

## Configuring the Controller (MPPI)

For humanoids or fast robots, the standard DWB (Dynamic Window Approach) controller is often too jerky. **MPPI (Model Predictive Path Integral)** is a modern controller available in Nav2 that uses GPU acceleration to test thousands of path variations per second.

```yaml title="nav2_params.yaml"
# Simplified MPPI Configuration
Controller:
  ros__parameters:
    FollowPath:
      plugin: "nav2_mppi_controller::MPPIController"
      time_steps: 56
      model_dt: 0.05
      batch_size: 2000
      vx_std: 0.2
      vy_std: 0.2
      wz_std: 0.4
      vx_max: 0.5
      vx_min: -0.35
      wz_max: 1.9
```

## Commanding the Robot

Once Nav2 is running, you can send a goal using a Python Action Client.

```python
# navigate_to_pose.py
from nav2_simple_commander.robot_navigator import BasicNavigator
import rclpy

def main():
    rclpy.init()
    nav = BasicNavigator()
    
    # Set the goal pose
    goal_pose = PoseStamped()
    goal_pose.header.frame_id = 'map'
    goal_pose.pose.position.x = 2.5
    goal_pose.pose.position.y = 1.0
    
    # Go!
    nav.goToPose(goal_pose)
    while not nav.isTaskComplete():
        print("Navigating...")
        
    print("Goal Reached!")
```
