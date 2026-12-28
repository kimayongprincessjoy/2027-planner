# Switch on log in and sign up

This uses Firebase, which is made by Google. It takes about 10 minutes, is free and needs no card. You do it once, on a computer, in the browser where you are signed in to Google.

The web link is already on: https://kimayongprincessjoy.github.io/2027-planner/

## 1. Make the project

1. Open https://console.firebase.google.com and press the button to create a project.
2. Name it `planner` and press **Continue**. Accept the terms if it asks.
3. Switch off **Gemini** and **Google Analytics** when it offers them. The planner needs neither.
4. Press **Create project** and wait until it is ready.

If it offers you a paid plan (Blaze), skip it. The free plan is called Spark.

## 2. Turn on log in

1. In the left menu, open **Security**, then **Authentication**. Press **Get started** if you see it.
2. Open **Sign-in method** and choose **Email/Password**.
3. Switch on the first option only, and press **Save**.

## 3. Make the private storage for entries

1. In the left menu, open **Databases & Storage**, then **Firestore**, and press **Create database**.
2. If it asks for an edition, choose **Standard**. Leave the database name as it is. Choose the location nearest you.
3. Choose **Production mode** and press **Create**.
4. Open the **Rules** tab. Delete everything there, paste everything from [firestore.rules](firestore.rules), and press **Publish**.

The rules are what keep each account private, so don't skip number 4.

## 4. Connect the planner

1. Press the gear at the top left, then **Project settings**. Under **Your apps**, press the **</>** button.
2. Name the app `planner` and press **Register app**. Leave Firebase Hosting unticked.
3. You will see a block that starts with `const firebaseConfig`. Copy `apiKey`, `authDomain`, `projectId` and `appId`.
4. In this repository, open `config.js`, press the pencil, paste each value between its quotes, and press **Commit changes**.

These values are meant to be public. GitHub or Google may still email you about a visible API key. That is expected for this one, as long as it is the browser key Firebase made and the rules above are published. **Never** put a service account key (a file that contains `private_key`) in this repository.

Wait a minute, open your web link and press **Sign up**.

## Bring over your entries from the Claude version

1. In the Claude version, open the palette button, then **Move my entries**, then **Copy my entries**.
2. In the web version, log in, open the same place, paste, and press **Bring them in**.

Photos don't come along, so add those again. The two versions stay separate after that: a change in one doesn't appear in the other.

## Good to know

- **Who can sign up:** anyone with the web link. Once everyone has an account, you can close sign-ups in **Authentication**, **Settings**, **User actions**.
- **Emails:** signing up sends no email, so check the address is typed correctly. Password reset emails come from Firebase and can land in spam.
- **Free limits:** 1 GB in total, and 50,000 documents opened a day. The planner groups small entries together so everyday use stays far below that. Photos are made smaller and count towards the 1 GB.
- **Mainland China:** Google services are usually blocked there, so the web version needs a VPN. The Claude version doesn't use Firebase.
- **Privacy:** each account opens only its own entries. As the owner of the database, you can see everything stored in it from the Firebase console, so tell anyone you invite.
