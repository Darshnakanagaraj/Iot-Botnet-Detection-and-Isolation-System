import time


# Detection threshold
REQUEST_THRESHOLD = 15


def detect_activity(request_count, time_window):
    """
    Detect suspicious activity based on request frequency.
    """

    request_rate = request_count / time_window

    print()
    print("----------------------------------------")
    print("        BOTNET DETECTION ENGINE")
    print("----------------------------------------")
    print(f"Requests detected : {request_count}")
    print(f"Time window       : {time_window} seconds")
    print(f"Request rate      : {request_rate:.2f} requests/sec")
    print(f"Threshold         : {REQUEST_THRESHOLD} requests/sec")

    if request_rate > REQUEST_THRESHOLD:
        print()
        print("!!! ATTACK DETECTED !!!")
        print("Suspicious network activity detected.")
        print("----------------------------------------")
        return "ATTACK"

    else:
        print()
        print("SYSTEM STATUS: SAFE")
        print("Normal network activity detected.")
        print("----------------------------------------")
        return "NORMAL"


print("========================================")
print("       IOT BOTNET DETECTION")
print("========================================")
print()

requests = int(input("Enter number of requests detected: "))
time_window = float(input("Enter time window in seconds: "))

result = detect_activity(requests, time_window)

print()
print("Detection Result:", result)