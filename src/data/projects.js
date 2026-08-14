import virtualMouse from "../assets/project-images/virtual-mouse.png";
import virtualVolume from "../assets/project-images/virtual-volume.png";
import virtualBrightness from "../assets/project-images/virtual-brightness.png";
import fingerCounter from "../assets/project-images/finger-counter.png";
import rockPaperScissors from "../assets/project-images/rock-paper-scissors.png";
import faceMask from "../assets/project-images/face-mask.png";
import drowsinessDetection from "../assets/project-images/drowsiness.png";
import virtualDrawing from "../assets/project-images/virtual-drawing-board.png";
const projects = [
  {
    id: 1,
    title: "🖱 Virtual Mouse Control",
      image: virtualMouse,
    description:
      "Control mouse cursor and left click using hand gestures.",
    technologies: "Python • OpenCV • MediaPipe • PyAutoGUI",
    github: "https://github.com/girishdhodi07/Virtual-Mouse-Control",

    features: [
      "Hand tracking using MediaPipe",
      "Cursor movement using Index Finger",
      "Left click using Thumb + Index Finger pinch",
      "Real-time webcam interaction",
    ],

    howItWorks:
      "Webcam → MediaPipe Hand Detection → Finger Tracking → Mouse Cursor Movement → Pinch Gesture → Left Click",

    code: `import cv2
import mediapipe as mp
import pyautogui
import math

pyautogui.FAILSAFE = False
pyautogui.PAUSE = 0

screen_w, screen_h = pyautogui.size()

mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

cap = cv2.VideoCapture(0)

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb_frame)

    if results.multi_hand_landmarks:

        for hand_landmarks in results.multi_hand_landmarks:

            mp_drawing.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

            landmarks = hand_landmarks.landmark

            thumb_x = int(landmarks[4].x * w)
            thumb_y = int(landmarks[4].y * h)

            index_x = int(landmarks[8].x * w)
            index_y = int(landmarks[8].y * h)

            distance = math.hypot(
                index_x - thumb_x,
                index_y - thumb_y
            )

            if distance < 30:
                pyautogui.click()

    cv2.imshow(
        "Virtual Mouse - Pinch Control",
        frame
    )

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 2,
    title: "🔊 Virtual Volume Control",
    image: virtualVolume,
    description:
      "Adjust system volume using the distance between thumb and index finger.",
    technologies: "Python • OpenCV • MediaPipe • Pycaw",
    github: "https://github.com/girishdhodi07/Virtual-Volume-Control-",

    features: [
      "Hand tracking using MediaPipe",
      "Thumb and Index Finger distance detection",
      "Real-time system volume control",
      "Visual volume percentage",
      "Volume bar display",
    ],

    howItWorks:
      "Webcam → Hand Detection → Thumb + Index Tracking → Distance Calculation → Volume Percentage → System Volume",

    code: `import cv2
import mediapipe as mp
import math
import numpy as np

from ctypes import cast, POINTER
from comtypes import CLSCTX_ALL
from pycaw.pycaw import AudioUtilities, IAudioEndpointVolume

devices = AudioUtilities.GetSpeakers()

interface = devices.Activate(
    IAudioEndpointVolume._iid_,
    CLSCTX_ALL,
    None
)

volume = cast(
    interface,
    POINTER(IAudioEndpointVolume)
)

volRange = volume.GetVolumeRange()

minVol = volRange[0]
maxVol = volRange[1]

cap = cv2.VideoCapture(0)

mpHands = mp.solutions.hands

hands = mpHands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

mpDraw = mp.solutions.drawing_utils

while True:

    success, img = cap.read()

    if not success:
        break

    img = cv2.flip(img, 1)

    rgb = cv2.cvtColor(
        img,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb)

    if results.multi_hand_landmarks:

        for handLms in results.multi_hand_landmarks:

            mpDraw.draw_landmarks(
                img,
                handLms,
                mpHands.HAND_CONNECTIONS
            )

            h, w, _ = img.shape

            x1 = int(handLms.landmark[4].x * w)
            y1 = int(handLms.landmark[4].y * h)

            x2 = int(handLms.landmark[8].x * w)
            y2 = int(handLms.landmark[8].y * h)

            length = math.hypot(
                x2 - x1,
                y2 - y1
            )

            vol = np.interp(
                length,
                [30, 250],
                [minVol, maxVol]
            )

            volume.SetMasterVolumeLevel(
                vol,
                None
            )

    cv2.imshow(
        "Virtual Volume Control",
        img
    )

    if cv2.waitKey(1) & 0xFF == 27:
        break

cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 3,
    title: "💡 Virtual Brightness Control",
    image: virtualBrightness,
    description:
      "Control laptop screen brightness using hand gestures.",
    technologies:
      "Python • OpenCV • MediaPipe • Screen Brightness Control",
       github: "https://github.com/girishdhodi07/Virtual-Brightness-Control",

    features: [
      "Hand tracking using MediaPipe",
      "Thumb and Index Finger distance detection",
      "Real-time brightness control",
      "Visual brightness percentage",
      "Brightness bar display",
    ],

    howItWorks:
      "Webcam → Hand Detection → Thumb + Index Tracking → Distance Calculation → Brightness Percentage → Screen Brightness",

    code: `import cv2
import mediapipe as mp
import math
import numpy as np
import screen_brightness_control as sbc

cap = cv2.VideoCapture(0)

cap.set(3, 1280)
cap.set(4, 720)

mpHands = mp.solutions.hands

hands = mpHands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

mpDraw = mp.solutions.drawing_utils

while True:

    success, img = cap.read()

    if not success:
        break

    img = cv2.flip(img, 1)

    rgb = cv2.cvtColor(
        img,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb)

    if results.multi_hand_landmarks:

        for handLms in results.multi_hand_landmarks:

            mpDraw.draw_landmarks(
                img,
                handLms,
                mpHands.HAND_CONNECTIONS
            )

            h, w, _ = img.shape

            x1 = int(handLms.landmark[4].x * w)
            y1 = int(handLms.landmark[4].y * h)

            x2 = int(handLms.landmark[8].x * w)
            y2 = int(handLms.landmark[8].y * h)

            length = math.hypot(
                x2 - x1,
                y2 - y1
            )

            brightness = int(
                np.interp(
                    length,
                    [30, 250],
                    [0, 100]
                )
            )

            brightness = max(
                0,
                min(100, brightness)
            )

            sbc.set_brightness(brightness)

            cv2.putText(
                img,
                f"{brightness} %",
                (30, 100),
                cv2.FONT_HERSHEY_SIMPLEX,
                1,
                (0, 255, 0),
                2
            )

    cv2.imshow(
        "Virtual Brightness Control",
        img
    )

    if cv2.waitKey(1) & 0xFF == 27:
        break

cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 4,
    title: "✋ Finger Counter",
    image: fingerCounter,
    description:
      "Detect fingers and display count from 0 to 5.",
    technologies:
      "Python • OpenCV • MediaPipe",             
      github: "https://github.com/girishdhodi07/Finger-Counter",

    features: [
      "Real-time hand detection",
      "Finger counting from 0 to 5",
      "Hand landmark tracking",
      "Visual finger count display",
    ],

    howItWorks:
      "Webcam → Hand Detection → Finger Landmark Analysis → Finger Status Detection → Finger Count",

    code: `import cv2
import mediapipe as mp

mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

TIP_IDS = [4, 8, 12, 16, 20]

def count_fingers(hand_landmarks, hand_label):

    landmarks = hand_landmarks.landmark

    fingers = []

    if hand_label == "Right":

        if landmarks[4].x < landmarks[3].x:
            fingers.append(1)
        else:
            fingers.append(0)

    else:

        if landmarks[4].x > landmarks[3].x:
            fingers.append(1)
        else:
            fingers.append(0)

    for idx in range(1, 5):

        tip_y = landmarks[TIP_IDS[idx]].y
        joint_y = landmarks[TIP_IDS[idx] - 2].y

        if tip_y < joint_y:
            fingers.append(1)
        else:
            fingers.append(0)

    return fingers.count(1)


cap = cv2.VideoCapture(0)

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb_frame)

    finger_count = 0

    if results.multi_hand_landmarks and results.multi_handedness:

        for hand_landmarks, handedness in zip(
            results.multi_hand_landmarks,
            results.multi_handedness
        ):

            mp_drawing.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

            hand_label = handedness.classification[0].label

            finger_count = count_fingers(
                hand_landmarks,
                hand_label
            )

    cv2.putText(
        frame,
        f"Fingers: {finger_count}",
        (30, 80),
        cv2.FONT_HERSHEY_SIMPLEX,
        1.5,
        (0, 255, 0),
        3
    )

    cv2.imshow(
        "Finger Counter",
        frame
    )

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
`,
  },

   {
    id: 5,
    title: "✊ Rock Paper Scissors",
    image: rockPaperScissors,
    description:
      "Play Rock Paper Scissors against the computer using hand gestures.",
    technologies:
      "Python • OpenCV • MediaPipe",
      github: "https://github.com/girishdhodi07/Rock-Paper-Scissors",

    features: [
      "Real-time hand gesture recognition",
      "Rock, Paper and Scissors detection",
      "Computer opponent",
      "Automatic winner detection",
      "Player and computer score",
    ],

    howItWorks:
      "Webcam → Hand Gesture Detection → Gesture Classification → Computer Move → Winner Detection",

    code: `import cv2
import mediapipe as mp
import random
import time

mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

CHOICES = ["Rock", "Paper", "Scissors"]


def detect_gesture(landmarks):

    index_up = landmarks[8].y < landmarks[6].y
    middle_up = landmarks[12].y < landmarks[10].y
    ring_up = landmarks[16].y < landmarks[14].y
    pinky_up = landmarks[20].y < landmarks[18].y

    if index_up and middle_up and ring_up and pinky_up:
        return "Paper"

    elif (
        index_up
        and middle_up
        and not ring_up
        and not pinky_up
    ):
        return "Scissors"

    elif (
        not index_up
        and not middle_up
        and not ring_up
        and not pinky_up
    ):
        return "Rock"

    return "Unknown"


def determine_winner(player, computer):

    if player == computer:
        return "Tie!"

    if (
        player == "Rock"
        and computer == "Scissors"
    ) or (
        player == "Paper"
        and computer == "Rock"
    ) or (
        player == "Scissors"
        and computer == "Paper"
    ):
        return "You Win!"

    return "Computer Wins!"


cap = cv2.VideoCapture(0)

player_score = 0
computer_score = 0

countdown_start = 0
counting_down = False

timer = 3

player_choice = "None"
computer_choice = "None"

result_text = "Press SPACE to start round"


while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb_frame)

    current_gesture = "None"

    if results.multi_hand_landmarks:

        for hand_landmarks in results.multi_hand_landmarks:

            mp_drawing.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

            current_gesture = detect_gesture(
                hand_landmarks.landmark
            )

    if counting_down:

        elapsed = time.time() - countdown_start

        timer = 3 - int(elapsed)

        if timer <= 0:

            counting_down = False

            if current_gesture != "Unknown":
                player_choice = current_gesture
            else:
                player_choice = "Rock"

            computer_choice = random.choice(
                CHOICES
            )

            result_text = determine_winner(
                player_choice,
                computer_choice
            )

            if result_text == "You Win!":
                player_score += 1

            elif result_text == "Computer Wins!":
                computer_score += 1

    cv2.rectangle(
        frame,
        (0, 0),
        (w, 120),
        (30, 30, 30),
        -1
    )

    cv2.putText(
        frame,
        f"Player: {player_score} | Computer: {computer_score}",
        (20, 35),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (255, 255, 255),
        2
    )

    if counting_down:

        cv2.putText(
            frame,
            f"SHOW GESTURE IN: {timer}",
            (180, 80),
            cv2.FONT_HERSHEY_SIMPLEX,
            1.0,
            (0, 255, 255),
            3
        )

    else:

        cv2.putText(
            frame,
            f"You: {player_choice} vs CPU: {computer_choice}",
            (20, 75),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (200, 200, 200),
            2
        )

        cv2.putText(
            frame,
            result_text,
            (20, 105),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 0),
            2
        )

    cv2.putText(
        frame,
        f"Live Gesture: {current_gesture}",
        (20, h - 20),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 0),
        2
    )

    cv2.imshow(
        "Rock Paper Scissors",
        frame
    )

    key = cv2.waitKey(1) & 0xFF

    if key == ord(" "):

        counting_down = True
        countdown_start = time.time()

    elif key == ord("q"):

        break


cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 6,
    title: "😷 Face Mask Detection",
    image: faceMask,
    description:
      "Detect whether a person is wearing a face mask.",
    technologies:
      "Python • OpenCV • MediaPipe",
      github: "https://github.com/girishdhodi07/Face-Mask-Detection",

    features: [
      "Real-time face detection",
      "Mask / No Mask detection",
      "Facial keypoint analysis",
      "Real-time webcam interaction",
    ],

    howItWorks:
      "Webcam → Face Detection → Facial Keypoint Analysis → Mask Status Detection → Result Display",

    code: `import cv2
import mediapipe as mp

mp_face_detection = mp.solutions.face_detection

face_detection = mp_face_detection.FaceDetection(
    model_selection=0,
    min_detection_confidence=0.5
)


def check_mask_status(image, keypoints, bbox):

    h, w, _ = image.shape

    x, y, bw, bh = bbox

    lower_face_y1 = int(y + bh * 0.5)
    lower_face_y2 = int(y + bh)

    lower_face_x1 = int(x)
    lower_face_x2 = int(x + bw)

    lower_face_y1 = max(0, lower_face_y1)
    lower_face_y2 = min(h, lower_face_y2)

    lower_face_x1 = max(0, lower_face_x1)
    lower_face_x2 = min(w, lower_face_x2)

    lower_face_roi = image[
        lower_face_y1:lower_face_y2,
        lower_face_x1:lower_face_x2
    ]

    if lower_face_roi.size == 0:
        return "UNKNOWN", (128, 128, 128)

    nose_y = keypoints[2].y * h
    mouth_y = keypoints[3].y * h

    eye_avg_y = (
        (keypoints[0].y + keypoints[1].y)
        / 2.0
    ) * h

    eye_to_nose = abs(
        nose_y - eye_avg_y
    )

    nose_to_mouth = abs(
        mouth_y - nose_y
    )

    gray_roi = cv2.cvtColor(
        lower_face_roi,
        cv2.COLOR_BGR2GRAY
    )

    laplacian_var = cv2.Laplacian(
        gray_roi,
        cv2.CV_64F
    ).var()

    if (
        nose_to_mouth < (0.35 * eye_to_nose)
        or laplacian_var < 100
    ):
        return "MASK DETECTED", (0, 255, 0)

    else:
        return "NO MASK", (0, 0, 255)


cap = cv2.VideoCapture(0)

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = face_detection.process(
        rgb_frame
    )

    if results.detections:

        for detection in results.detections:

            bboxC = (
                detection
                .location_data
                .relative_bounding_box
            )

            x = int(bboxC.xmin * w)
            y = int(bboxC.ymin * h)

            bw = int(bboxC.width * w)
            bh = int(bboxC.height * h)

            x = max(0, x)
            y = max(0, y)

            keypoints = (
                detection
                .location_data
                .relative_keypoints
            )

            status_label, color = (
                check_mask_status(
                    frame,
                    keypoints,
                    (x, y, bw, bh)
                )
            )

            cv2.rectangle(
                frame,
                (x, y),
                (x + bw, y + bh),
                color,
                2
            )

            cv2.rectangle(
                frame,
                (x, y - 35),
                (x + bw, y),
                color,
                -1
            )

            cv2.putText(
                frame,
                status_label,
                (x + 10, y - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.65,
                (255, 255, 255),
                2
            )

    cv2.imshow(
        "Face Mask Detection",
        frame
    )

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break


cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 7,
    title: "😴 Drowsiness Detection",
    image: drowsinessDetection,
    description:
      "Detect eye closure and trigger an alarm.",
    technologies:
      "Python • OpenCV • MediaPipe",
      github: "https://github.com/girishdhodi07/Drowsiness-Detection",

    features: [
      "Real-time face landmark detection",
      "Eye tracking",
      "Eye Aspect Ratio (EAR) calculation",
      "Drowsiness detection",
      "Alarm alert",
    ],

    howItWorks:
      "Camera → Face Detection → Eye Tracking → Eye Closure Analysis → Drowsiness Alert",

    code: `import cv2
import mediapipe as mp
import math
import time

mp_face_mesh = mp.solutions.face_mesh

face_mesh = mp_face_mesh.FaceMesh(
    max_num_faces=1,
    refine_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

LEFT_EYE = [
    362, 385, 387,
    263, 373, 380
]

RIGHT_EYE = [
    33, 160, 158,
    133, 153, 144
]

EAR_THRESHOLD = 0.21
CLOSED_TIME_THRESHOLD = 1.5


def calculate_distance(point1, point2):

    return math.hypot(
        point1.x - point2.x,
        point1.y - point2.y
    )


def calculate_ear(landmarks, eye_indices):

    p1 = landmarks[eye_indices[0]]
    p2 = landmarks[eye_indices[1]]
    p3 = landmarks[eye_indices[2]]
    p4 = landmarks[eye_indices[3]]
    p5 = landmarks[eye_indices[4]]
    p6 = landmarks[eye_indices[5]]

    v1 = calculate_distance(p2, p6)
    v2 = calculate_distance(p3, p5)

    h = calculate_distance(p1, p4)

    ear = (v1 + v2) / (2.0 * h)

    return ear


def trigger_alarm():

    try:

        import winsound

        winsound.Beep(
            2500,
            500
        )

    except ImportError:

        print(
            "\\a",
            end="",
            flush=True
        )


cap = cv2.VideoCapture(0)

sleep_start_time = None
drowsy_alert = False

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = face_mesh.process(
        rgb_frame
    )

    if results.multi_face_landmarks:

        for face_landmarks in results.multi_face_landmarks:

            landmarks = face_landmarks.landmark

            left_ear = calculate_ear(
                landmarks,
                LEFT_EYE
            )

            right_ear = calculate_ear(
                landmarks,
                RIGHT_EYE
            )

            avg_ear = (
                left_ear + right_ear
            ) / 2.0

            for idx in (
                LEFT_EYE + RIGHT_EYE
            ):

                x = int(
                    landmarks[idx].x * w
                )

                y = int(
                    landmarks[idx].y * h
                )

                cv2.circle(
                    frame,
                    (x, y),
                    2,
                    (0, 255, 0),
                    -1
                )

            if avg_ear < EAR_THRESHOLD:

                if sleep_start_time is None:
                    sleep_start_time = time.time()

                closed_duration = (
                    time.time()
                    - sleep_start_time
                )

                if (
                    closed_duration
                    >= CLOSED_TIME_THRESHOLD
                ):

                    drowsy_alert = True
                    trigger_alarm()

            else:

                sleep_start_time = None
                drowsy_alert = False

            status_color = (
                (0, 255, 0)
                if avg_ear >= EAR_THRESHOLD
                else (0, 165, 255)
            )

            cv2.putText(
                frame,
                f"EAR: {avg_ear:.2f}",
                (30, 50),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.8,
                status_color,
                2
            )

            if drowsy_alert:

                cv2.rectangle(
                    frame,
                    (0, h - 80),
                    (w, h),
                    (0, 0, 255),
                    -1
                )

                cv2.putText(
                    frame,
                    "DROWSINESS ALERT!",
                    (50, h - 30),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    1.0,
                    (255, 255, 255),
                    3
                )

    cv2.imshow(
        "Drowsiness Detection System",
        frame
    )

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break


cap.release()
cv2.destroyAllWindows()
`,
  },

  {
    id: 8,
    title: "🎨 Virtual Drawing Board",
    image: virtualDrawing,
    description:
      "Draw virtually using finger gestures.",
    technologies:
      "Python • OpenCV • MediaPipe • NumPy",
      github: "https://github.com/girishdhodi07/Virtual-Drawing-Board",

    features: [
      "Real-time hand tracking",
      "Air drawing using index finger",
      "Multiple drawing colors",
      "Virtual eraser",
      "Clear canvas gesture",
    ],

    howItWorks:
      "Webcam → Hand Tracking → Finger Gesture Detection → Drawing Canvas → Virtual Drawing",

    code: `import cv2
import mediapipe as mp
import numpy as np

mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.8,
    min_tracking_confidence=0.8
)

cap = cv2.VideoCapture(0)

cap.set(3, 1280)
cap.set(4, 720)

canvas = None

draw_color = (255, 0, 0)

brush_thickness = 7
eraser_thickness = 50

prev_x = 0
prev_y = 0

COLORS = [
    {
        "name": "Blue",
        "color": (255, 0, 0),
        "box": (200, 10, 320, 80)
    },
    {
        "name": "Green",
        "color": (0, 255, 0),
        "box": (340, 10, 460, 80)
    },
    {
        "name": "Red",
        "color": (0, 0, 255),
        "box": (480, 10, 600, 80)
    },
    {
        "name": "Yellow",
        "color": (0, 255, 255),
        "box": (620, 10, 740, 80)
    },
    {
        "name": "Eraser",
        "color": (0, 0, 0),
        "box": (760, 10, 880, 80)
    }
]

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    frame = cv2.flip(frame, 1)

    h, w, _ = frame.shape

    if canvas is None:

        canvas = np.zeros(
            (h, w, 3),
            dtype=np.uint8
        )

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb_frame)

    if results.multi_hand_landmarks:

        for hand_landmarks in results.multi_hand_landmarks:

            landmarks = hand_landmarks.landmark

            index_x = int(
                landmarks[8].x * w
            )

            index_y = int(
                landmarks[8].y * h
            )

            index_up = (
                landmarks[8].y <
                landmarks[6].y
            )

            middle_up = (
                landmarks[12].y <
                landmarks[10].y
            )

            ring_up = (
                landmarks[16].y <
                landmarks[14].y
            )

            pinky_up = (
                landmarks[20].y <
                landmarks[18].y
            )

            if index_up and middle_up:

                prev_x = 0
                prev_y = 0

                cv2.circle(
                    frame,
                    (index_x, index_y),
                    12,
                    draw_color,
                    -1
                )

                if index_y < 100:

                    for item in COLORS:

                        x1, y1, x2, y2 = item["box"]

                        if (
                            x1 < index_x < x2
                            and y1 < index_y < y2
                        ):

                            draw_color = item["color"]

            elif index_up and not middle_up:

                cv2.circle(
                    frame,
                    (index_x, index_y),
                    8,
                    draw_color,
                    -1
                )

                if prev_x == 0 and prev_y == 0:

                    prev_x = index_x
                    prev_y = index_y

                thickness = (
                    eraser_thickness
                    if draw_color == (0, 0, 0)
                    else brush_thickness
                )

                cv2.line(
                    canvas,
                    (prev_x, prev_y),
                    (index_x, index_y),
                    draw_color,
                    thickness
                )

                prev_x = index_x
                prev_y = index_y

            elif (
                not index_up
                and not middle_up
                and not ring_up
                and not pinky_up
            ):

                canvas = np.zeros(
                    (h, w, 3),
                    dtype=np.uint8
                )

                prev_x = 0
                prev_y = 0

            else:

                prev_x = 0
                prev_y = 0

            mp_drawing.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

    canvas_gray = cv2.cvtColor(
        canvas,
        cv2.COLOR_BGR2GRAY
    )

    _, img_inv = cv2.threshold(
        canvas_gray,
        20,
        255,
        cv2.THRESH_BINARY_INV
    )

    img_inv = cv2.cvtColor(
        img_inv,
        cv2.COLOR_GRAY2BGR
    )

    frame = cv2.bitwise_and(
        frame,
        img_inv
    )

    frame = cv2.bitwise_or(
        frame,
        canvas
    )

    cv2.rectangle(
        frame,
        (0, 0),
        (w, 90),
        (40, 40, 40),
        -1
    )

    for item in COLORS:

        x1, y1, x2, y2 = item["box"]

        if item["name"] == "Eraser":

            cv2.rectangle(
                frame,
                (x1, y1),
                (x2, y2),
                (200, 200, 200),
                -1
            )

            cv2.putText(
                frame,
                "ERASE",
                (x1 + 15, y1 + 45),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 0, 0),
                2
            )

        else:

            cv2.rectangle(
                frame,
                (x1, y1),
                (x2, y2),
                item["color"],
                -1
            )

            cv2.putText(
                frame,
                item["name"],
                (x1 + 15, y1 + 45),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (255, 255, 255),
                2
            )

        if draw_color == item["color"]:

            cv2.rectangle(
                frame,
                (x1 - 2, y1 - 2),
                (x2 + 2, y2 + 2),
                (255, 255, 255),
                3
            )

    cv2.imshow(
        "Virtual Air Canvas",
        frame
    )

    key = cv2.waitKey(1) & 0xFF

    if key == ord("c"):

        canvas = np.zeros(
            (h, w, 3),
            dtype=np.uint8
        )

    elif key == ord("q"):

        break


cap.release()
cv2.destroyAllWindows()
`,
  },
];

export default projects;