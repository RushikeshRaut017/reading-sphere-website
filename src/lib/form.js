export const initialEnquiry = {
  name: "",
  mobile: "",
  message: "",
  company: "", // honeypot — real visitors never fill this
};

/** Normalises +91 / 0 prefixes before validating an Indian mobile number. */
export function normalizeMobile(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function validateEnquiry(values) {
  const errors = {};
  const name = values.name.trim();
  const mobile = normalizeMobile(values.mobile);

  if (!name) {
    errors.name = "Please enter the student’s name.";
  } else if (name.length < 2) {
    errors.name = "Please enter at least 2 characters.";
  } else if (name.length > 80) {
    errors.name = "Please keep the name under 80 characters.";
  }

  if (!values.mobile.trim()) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(mobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  if (values.message.length > 500) {
    errors.message = "Please keep your message under 500 characters.";
  }

  return errors;
}

export function invalidFields(errors) {
  return Object.keys(errors);
}

export function enquiryMessage(values) {
  const mobile = normalizeMobile(values.mobile);
  return [
    "Admission enquiry — Reading Sphere Abhyasika",
    "",
    `Name: ${values.name.trim()}`,
    `Mobile: ${mobile}`,
    values.message.trim() ? `Message: ${values.message.trim()}` : "Message: —",
  ].join("\n");
}
