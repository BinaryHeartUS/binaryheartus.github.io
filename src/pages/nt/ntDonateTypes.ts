export interface NTDonateFieldIds {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  donationContents: string;
  additionalNotes: string;
  heardAbout?: string;
}

export interface NTDonateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  donationContents: string;
  additionalNotes: string;
  heardAbout: string;
}

export interface NTDonateSubmitInfo {
  secondsToFill: number;
}
