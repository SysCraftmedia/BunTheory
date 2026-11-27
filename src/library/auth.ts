import { auth } from "../app/api/auth/[...nextauth]/option";



export async function GetCurrentUser(req?:Request) {
    const session = await auth()

    if (!session || !session.user) {
    return null;
  }

  return session.user;
}