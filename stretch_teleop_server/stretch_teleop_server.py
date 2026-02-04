from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn
import json

import threading
import uuid

# Uncomment when running on the robot
# import stretch_body.robot as rb

app = FastAPI(title="Stretch Teleop Server", version="1.0.0")

# CORS middleware for webapp connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to your webapp's origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============ Pydantic Models ============

class VelocityCommand(BaseModel):
    """Velocity commands for continuous teleop control"""
    base_translate: float = 0.0  # m/s, positive = forward
    base_rotate: float = 0.0     # rad/s, positive = counter-clockwise
    lift: float = 0.0            # m/s, positive = up
    arm: float = 0.0             # m/s, positive = extend
    wrist_yaw: float = 0.0       # rad/s
    wrist_pitch: float = 0.0     # rad/s
    wrist_roll: float = 0.0      # rad/s
    gripper: float = 0.0         # positive = open, negative = close
    head_pan: float = 0.0        # rad/s
    head_tilt: float = 0.0       # rad/s


class PositionCommand(BaseModel):
    """Absolute position commands"""
    lift: Optional[float] = None       # meters
    arm: Optional[float] = None        # meters
    wrist_yaw: Optional[float] = None  # radians
    wrist_pitch: Optional[float] = None
    wrist_roll: Optional[float] = None
    gripper: Optional[float] = None    # 0-1 (closed to open)
    head_pan: Optional[float] = None   # radians
    head_tilt: Optional[float] = None  # radians


class RobotStatus(BaseModel):
    """Current robot state"""
    is_homed: bool = False
    is_runstopped: bool = False
    lift_position: float = 0.0
    arm_position: float = 0.0
    wrist_yaw: float = 0.0
    wrist_pitch: float = 0.0
    wrist_roll: float = 0.0
    gripper_position: float = 0.0
    head_pan: float = 0.0
    head_tilt: float = 0.0
    base_x: float = 0.0
    base_y: float = 0.0
    base_theta: float = 0.0


# ============ Robot Connection ============

class RobotController:
    def __init__(self):
        self.robot = None
        self.connected = False
        self._session_lock = threading.Lock()
        self.sessionId = None
        self.ws = None

    def _acquire_session(self, session_id: str) -> bool:
        """Try to claim exclusive control for session_id. Returns True if granted."""
        with self._session_lock:
            if self.sessionId is None:
                self.sessionId = session_id
                if not self.connected:
                    self.connect()
                return True
            return False

    def _release_session(self, session_id: str) -> bool:
        """Release session if it owns the lock."""
        with self._session_lock:
            if self.sessionId == session_id:
                self.sessionId = None
                # Optionally disconnect when released:
                self.disconnect()
                return True
            return False

    def is_session_active(self) -> bool:
        with self._session_lock:
            return self.sessionId is not None

    def connect(self, ) -> bool:
        """Initialize connection to the Stretch robot"""

        # we already check is session is active. if we're here, then it isn't.

        self.sessionId = uuid.uuid4()

        try:
            # Uncomment when running on the robot:
            # self.robot = rb.Robot()
            # self.robot.startup()
            self.connected = True
            print("Robot connected (simulated mode)")
            return True
        except Exception as e:
            print(f"Failed to connect to robot: {e}")
            self.connected = False
            return False
    
    def disconnect(self):
        """Safely disconnect from the robot"""
        if self.robot:
            # self.robot.stop()
            pass
        self.connected = False
        self.sessionId = None
    
    def send_velocity_command(self, cmd: VelocityCommand):
        """Send velocity commands to robot joints"""
        if not self.connected:
            return
        
        # Uncomment when running on robot:
        # self.robot.base.set_velocity(cmd.base_translate, cmd.base_rotate)
        # self.robot.lift.set_velocity(cmd.lift)
        # self.robot.arm.set_velocity(cmd.arm)
        # self.robot.end_of_arm.get_joint('wrist_yaw').set_velocity(cmd.wrist_yaw)
        # self.robot.end_of_arm.get_joint('wrist_pitch').set_velocity(cmd.wrist_pitch)
        # self.robot.end_of_arm.get_joint('wrist_roll').set_velocity(cmd.wrist_roll)
        # self.robot.end_of_arm.get_joint('stretch_gripper').set_velocity(cmd.gripper)
        # self.robot.head.get_joint('head_pan').set_velocity(cmd.head_pan)
        # self.robot.head.get_joint('head_tilt').set_velocity(cmd.head_tilt)
        # self.robot.push_command()
        pass
    
    def send_position_command(self, cmd: PositionCommand):
        """Send position commands to robot joints"""
        if not self.connected:
            return
        
        # Uncomment when running on robot:
        # if cmd.lift is not None:
        #     self.robot.lift.move_to(cmd.lift)
        # if cmd.arm is not None:
        #     self.robot.arm.move_to(cmd.arm)
        # ... etc for other joints
        # self.robot.push_command()
        pass
    
    def get_status(self) -> RobotStatus:
        """Get current robot status"""
        if not self.connected:
            return RobotStatus()
        
        # Uncomment when running on robot:
        # status = self.robot.get_status()
        # return RobotStatus(
        #     is_homed=self.robot.is_homed(),
        #     is_runstopped=self.robot.is_runstopped(),
        #     lift_position=status['lift']['pos'],
        #     arm_position=status['arm']['pos'],
        #     ... etc
        # )
        return RobotStatus()
    
    def home(self):
        """Home all robot joints"""
        if self.robot:
            # self.robot.home()
            pass
    
    def stop(self):
        """Emergency stop - halt all motion"""
        if self.robot:
            # self.robot.stop()
            pass


# Global robot controller instance
robot_controller = RobotController()


# ============ REST Endpoints ============

@app.get("/")
async def root():
    return {"message": "Stretch Teleop Server", "status": "running"}


@app.get("/status", response_model=RobotStatus)
async def get_status():
    """Get current robot status"""
    return robot_controller.get_status()


@app.post("/stop")
async def stop_robot():
    """
        Emergency stop
        Here, we do not care who sends the signal in case of emergency.
    """
    robot_controller.stop()
    return {"status": "stopped"}


# ============ WebSocket for Real-time Teleop ============

@app.websocket("/ws/teleop")
async def websocket_teleop(websocket: WebSocket):
    """
    WebSocket endpoint for real-time teleop control.
    
    Expected message format (JSON):
    {
        "type": "velocity",
        "data": { ...VelocityCommand fields... }
    }
    or
    {
        "type": "position", 
        "data": { ...PositionCommand fields... }
    }
    """

    if robot_controller.is_session_active():
        await websocket.close(code=4000)  # Close with a custom code indicating session is active
        return

    robot_controller.connect()
    robot_controller.home()
    await websocket.accept()
    client_session = str(uuid.uuid4())
    robot_controller.ws = websocket
    print("WebSocket client connected")
    
    try:
        while True:
            # Receive command from webapp
            data = await websocket.receive_text()
            message = json.loads(data)
            
            msg_type = message.get("type")
            msg_data = message.get("data", {})
            
            if msg_type == "velocity":
                cmd = VelocityCommand(**msg_data)
                robot_controller.send_velocity_command(cmd)
            elif msg_type == "position":
                cmd = PositionCommand(**msg_data)
                robot_controller.send_position_command(cmd)
            elif msg_type == "stop":
                robot_controller.stop()
            elif msg_type == "status":
                status = robot_controller.get_status()
                await websocket.send_json({"type": "status", "data": status.model_dump()})
            
            # Send acknowledgment
            await websocket.send_json({"type": "ack", "received": msg_type})
            
    except WebSocketDisconnect:
        print("WebSocket client disconnected")
    except Exception as e:
        print(f"WebSocket error: {e}")
        await websocket.close()
    finally:
        robot_controller._release_session(client_session)
        robot_controller.ws = None


# ============ Startup/Shutdown ============

@app.on_event("startup")
async def startup_event():
    print("Stretch Teleop Server starting...")


@app.on_event("shutdown")
async def shutdown_event():
    print("Stretch Teleop Server shutting down...")


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)





