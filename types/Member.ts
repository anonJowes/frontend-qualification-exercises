export interface Member {
  id: string;
  name: string;
  verificationStatus: StatusType;
  emailAddress: string;
  mobileNumber: string;
  domain: string;
  dateTimeCreated: string;
  status: StatusType;
  dateTimeLastActive: string;
}
export type StatusType =
  | "Verified"
  | "Unverified"
  | "Pending"
  | "Active"
  | "Blacklisted"
  | "Disabled";
