# Week 03-05: ROS 2 Nodes, Topics, and Services

This section dives into the fundamental communication mechanisms in ROS 2: nodes, topics, and services. You will learn how these components interact to build complex robotic applications.

## Key Concepts:

- **Nodes**: Executable processes in ROS 2 that perform computations.
- **Topics**: Asynchronous, publish-subscribe communication for streaming data.
  - Publisher-Subscriber Model
  - Message Types
  - `ros2 topic` command-line tool
- **Services**: Synchronous, request-reply communication for one-shot interactions.
  - Client-Server Model
  - Service Types
  - `ros2 service` command-line tool
- **Actions**: Long-running, goal-based communication with feedback.

## Practical Application:

- Creating Custom Message and Service Types
- Implementing ROS 2 Nodes (Publisher, Subscriber, Client, Server)
- Debugging ROS 2 Communication with `rqt_graph`