# Switch on log in and sign up

This takes about 15 minutes and is free. You do it once. Do it on a computer.

## 1. Get your web link

1. In this repository on GitHub, open **Settings**, then **Pages** in the left menu.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the branch **main** and the folder **/ (root)**, then press **Save**.
4. After a minute or two, refresh. Your link appears at the top: `https://kimayongprincessjoy.github.io/2027-planner/`

Anyone with the link can open the log in page. Nobody can see your entries without your password.

## 2. Make the account database

1. Go to https://supabase.com and make a free account. Use the email you want to log in to the planner with.
2. Press **New project**. Give it any name, let it generate a database password, choose the region nearest you, and create it. Wait until it is ready.
3. Open **SQL Editor** in the left menu. Open [setup.sql](setup.sql) here, copy everything, paste it there and press **Run**. It should say "Success". Run it only once.
4. Open **Authentication**, then **URL Configuration**. Put your web link from step 1 in **Site URL** and save. Add the same link under **Redirect URLs**.

## 3. Connect the two

1. In Supabase, press **Connect** at the top. Copy the **Project URL** and the **Publishable key** (it starts with `sb_publishable_`).
2. In this repository, open `config.js`, press the pencil, paste each value between its quotes, and press **Commit changes**.

Both values are meant to be public. **Never** paste a key that starts with `sb_secret_`, a key called `service_role`, or your database password into any file here.

Wait a minute, open your web link, press **Sign up**, and open the link in the email you get.

## Bring over your entries from the Claude version

1. In the Claude version, open the palette button, then **Move my entries**, then **Copy my entries**.
2. In the web version, log in, open the same place, paste, and press **Bring them in**.

Photos don't come along, so add those again. The two versions stay separate after that: a change in one doesn't appear in the other.

## Good to know

- **Emails:** the free email service sends only to members of your Supabase team, two an hour. That is enough for you. For other people to sign up, either connect your own email service (Supabase calls it custom SMTP) or turn off **Confirm email** under Authentication.
- **Only you:** once you have signed up, you can turn off new sign-ups under Authentication.
- **Long breaks:** a free project pauses after about a week without use. Your entries are kept; press **Resume project** in Supabase to wake it.
- **Privacy:** each account opens only its own entries. As the owner of the database, you can see everything stored in it from the Supabase dashboard, so tell anyone you invite.
