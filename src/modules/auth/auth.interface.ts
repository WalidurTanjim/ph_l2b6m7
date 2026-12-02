type UserRoles = "admin" | "moderator" | "user";

export interface User {
     name: string;
     email: string;
     password: string;
     role: UserRoles;
}

export interface SignInUser {
     email: string;
     password: string;
}
