import User from "../models/User.js";

export async function createSession(request, response) {
  const {
    uid,
    email,
    name,
    email_verified: emailVerified,
    firebase,
  } = request.firebaseUser;
  const authProvider = firebase?.sign_in_provider || "password";
  const isVerified = Boolean(emailVerified || authProvider === "google.com");

  const user = await User.findOneAndUpdate(
    { firebaseUid: uid },
    {
      $set: {
        email,
        displayName: name || "",
        emailVerified: isVerified,
        authProvider,
        ...(isVerified && { emailVerifiedAt: new Date() }),
      },
      $setOnInsert: {
        firebaseUid: uid,
        role: "user",
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
    },
  ).select("-__v");

  response.json({
    message: "Authenticated session confirmed.",
    user,
  });
}
