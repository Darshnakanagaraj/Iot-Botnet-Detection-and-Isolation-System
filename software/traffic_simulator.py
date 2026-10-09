import time

print("========================================")
print("       IoT TRAFFIC SIMULATOR")
print("========================================")
print()

print("1. Normal IoT Activity")
print("2. Suspicious IoT Activity")
print()

choice = input("Select traffic type (1/2): ")

print()

if choice == "1":

    print("Starting NORMAL traffic...")
    print()

    for i in range(10):
        print(f"Request {i + 1} -> NORMAL")
        time.sleep(1)

    print()
    print("NORMAL traffic completed.")

elif choice == "2":

    print("Starting SUSPICIOUS traffic...")
    print()

    for i in range(30):
        print(f"Request {i + 1} -> SUSPICIOUS")
        time.sleep(0.1)

    print()
    print("SUSPICIOUS traffic completed.")

else:

    print("Invalid choice.")


