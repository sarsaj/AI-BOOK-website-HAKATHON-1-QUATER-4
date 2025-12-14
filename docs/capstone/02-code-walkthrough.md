---
sidebar_position: 3
title: Code Walkthrough
---

# The Source Code

Here is the `demo_day.py`, the massive script that runs the show.

## The Launch File

First, we need to launch the world.

```python title="bringup.launch.py"
def generate_launch_description():
    return LaunchDescription([
        # 1. Start Gazebo with our World
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource([pkg_share, '/launch/gazebo.launch.py']),
        ),
        # 2. Start Nav2
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource([nav2_share, '/launch/navigation_launch.py']),
        ),
        # 3. Start MoveIt
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource([moveit_share, '/launch/move_group.launch.py']),
        ),
        # 4. Start our AI Nodes
        Node(package='my_robot_ai', executable='whisper_node'),
        Node(package='my_robot_ai', executable='orchestrator_node'),
    ])
```

## The Orchestrator Logic (`demo_day.py`)

```python
class Orchestrator(Node):
    def __init__(self):
        super().__init__('orchestrator')
        self.nav = BasicNavigator()
        self.move_group = MoveGroupInterface("arm", "base_link")
        
    def execute_mission(self, plan):
        for step in plan:
            if step['action'] == 'navigate':
                self.goto(step['location'])
            elif step['action'] == 'pick':
                self.pick(step['object'])
                
    def goto(self, location_name):
        # We assume we have a database of coordinates
        coords = self.lookup_location(location_name)
        
        goal = PoseStamped()
        goal.header.frame_id = 'map'
        goal.pose.position.x = coords['x']
        goal.pose.position.y = coords['y']
        
        self.nav.goToPose(goal)
        while not self.nav.isTaskComplete():
            pass # Block until arrived
            
    def pick(self, object_name):
        # 1. Detect object pose using Vision Node
        pose = self.get_object_pose(object_name)
        
        # 2. Plan path with MoveIt
        self.move_group.set_pose_target(pose)
        plan = self.move_group.plan()
        
        # 3. Execute
        self.move_group.execute(plan, wait=True)
        
        # 4. Close Gripper
        self.gripper.close()
```

## Running the Demo

1.  **Terminal 1**: `ros2 launch my_robot_bringup bringup.launch.py`
    - Wait for Gazebo and Rviz to appear.
2.  **Terminal 2**: `ros2 run my_robot_ai demo_day`
3.  **Action**: Speak into your microphone: *"Robot, get the red mug."*
4.  **Result**: Watch the robot calculate, drive, and grab!
