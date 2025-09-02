import { FC } from "react";
import { IUser } from "../types/types";
import UserItem from "./UserItem";

interface UserListProps {
  users: IUser[];
}

const UserList: FC<UserListProps> = ({ users }) => {
  const usersList = users.map((user) => {
    return <UserItem key={user.id} user={user} />;
  });

  return <div>{usersList}</div>;
};

export default UserList;
