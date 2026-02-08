import { auth, db } from "./firebaseOptions.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
  const registrationForm = document.getElementById("registration-form");
  if (registrationForm) {
    registrationForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("full-name").value;
      const email = document.getElementById("email-address").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;
      const terms = document.getElementById("terms").checked;
      const studentId = document.getElementById("student-id").value;

      // Get role from Alpine.js data
      const role = registrationForm.__x.$data.role;

      // Popups
      const successPopup = document.getElementById("success-popup");
      const errorPopup = document.getElementById("error-popup");
      const errorDiv = document.getElementById("error-message");
      errorDiv.textContent = ""; // Clear previous errors

      if (password !== confirmPassword) {
        errorDiv.textContent = "Passwords do not match.";
        return;
      }

      if (!terms) {
        errorDiv.textContent = "You must agree to the Terms and Conditions.";
        return;
      }

      try {
        // 1. Create user in Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;
        console.log("User created successfully:", user.uid);

        // 2. Create user document in Firestore
        const userDocRef = doc(db, "users", user.uid);
        const userData = {
          uid: user.uid,
          fullName: fullName,
          email: email,
          role: role === "organizer" ? "organizer" : "student", // Map 'user' to 'student' for compatibility, or keep 'user'
          studentId: studentId,
          createdAt: serverTimestamp(),
          status: role === "organizer" ? "pending" : "active", // Organizer requests might need approval
        };
        await setDoc(userDocRef, userData);
        console.log("User data saved to Firestore.");

        // Show Success Popup
        if (role === "organizer") {
          successPopup.textContent = "Request Sent Successfully!";
          successPopup.style.borderColor = "#0f0"; // Green
        } else {
          successPopup.textContent = "Successfully Registered!";
        }
        successPopup.style.display = "block";

        setTimeout(() => {
          if (role === "admin") {
            // Should not happen in this flow usually
            window.location.href = "admin_dashboard.html";
          } else {
            window.location.href = "user_dashboard.html";
          }
        }, 2000);
      } catch (error) {
        console.error("Registration Error:", error);
        errorPopup.textContent = "Registration Failed: " + error.message;
        errorPopup.style.display = "block";
        setTimeout(() => {
          errorPopup.style.display = "none";
        }, 3000);
      }
    });
  }
});
