import User from "../models/User.js";

export async function createSession(request, response) {
  const { uid, email, name } = request.firebaseUser;

  const user = await User.findOneAndUpdate(
    { firebaseUid: uid },
    {
      $set: {
        email,
        displayName: name || "",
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
