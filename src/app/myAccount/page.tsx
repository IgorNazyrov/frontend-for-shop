import { getServerUserData } from "@/lib/api/serverUsers";
import { NotFullUser } from "@/types/userTypes";

export default async function myAccount() {
  const user: NotFullUser = await getServerUserData()

  return (
    <>
      <section>
        <h2>My orders</h2>
      </section>
      <section>
        <h2>Credentials</h2>
        <div>
          <div>
            <span>Username</span>
            <span>{user.userName}</span>
          </div>
          <div>
            <span>Email</span>
            <span>{user.email}</span>
          </div>
        </div>
      </section>
    </>
  );
}
