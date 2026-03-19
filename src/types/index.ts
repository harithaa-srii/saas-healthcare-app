export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  condition: string;
  status: "Admitted" | "Discharged" | "Critical";
  doctor: string;
  admittedOn: string;
}

export interface User {
  email: string;
  uid: string;
}
