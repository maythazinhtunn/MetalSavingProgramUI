import { useState } from "react";
import axios from "axios";
import { Box, Button, Typography, Paper } from "@mui/material";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { FormData, ErrorState } from "../types/formTypes";
import { CustomSelect } from "../components/forms/CustomSelect";
import { CustomTextField } from "../components/forms/CustomTextField";
import { CustomCheckbox } from "../components/forms/CustomCheckbox";
import { CustomCheckboxGroup } from "../components/forms/CustomCheckboxGroup";
import { SelectChangeEvent } from "@mui/material";
import { formSelectOptions } from "../constants/formOptions";

const morningCallBaseURL = process.env.REACT_APP_MORNING_CALL_API_BASE_URL;

const MorningCallSubscriptionTable = () => {
  const [formData, setFormData] = useState<FormData>({
    gsc_id: "",
    name: "",
    email: "",
    phone_no: "",
    whatsapp_no: "",
    language: "default",
    timezone: "Asia/Singapore",
    currency: [],
    unit: [],
    metal_type: [],
    whatsapp_registration: false,
    email_registration: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ErrorState>({});

  const validateForm = (): boolean => {
    const errors: ErrorState = {};
    let isValid = true;

    // Required fields validation
    if (!formData.gsc_id.trim()) {
      errors.gsc_id = "GSC ID is required";
      isValid = false;
    }
    if (!formData.name.trim()) {
      errors.name = "Full name is required";
      isValid = false;
    }
    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    }
    if (!formData.phone_no.trim()) {
      errors.phone_no = "Phone number is required";
      isValid = false;
    }
    if (!formData.whatsapp_no.trim()) {
      errors.whatsapp_no = "Whatsapp number is required";
      isValid = false;
    }

    // Checkbox group validation
    if (formData.currency.length === 0) {
      errors.currency = "Please select at least one currency";
      isValid = false;
    }
    if (formData.unit.length === 0) {
      errors.unit = "Please select at least one unit";
      isValid = false;
    }
    if (formData.metal_type.length === 0) {
      errors.metal_type = "Please select at least one metal type";
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await axios.post(
        `${morningCallBaseURL}/users/register`,
        formData
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Registration successful!");
        setFormData({
          gsc_id: "",
          name: "",
          email: "",
          phone_no: "",
          whatsapp_no: "",
          language: "default",
          timezone: "Asia/Singapore",
          currency: [],
          unit: [],
          metal_type: [],
          whatsapp_registration: false,
          email_registration: false,
        });
        setFieldErrors({});
        setSubmitSuccess(true);
      }
    } catch (error: any) {
      console.error("Full error object:", error);

      if (error.response) {
        const { data, status } = error.response;

        if (status === 400) {
          const errorMessage = data.detail.toLowerCase();

          // Map backend errors to field errors
          const newErrors: ErrorState = {};

          if (errorMessage.includes("email")) {
            newErrors.email = "This email is already registered";
          }
          if (errorMessage.includes("phone")) {
            newErrors.phone_no = "This phone number is already registered";
          }
          if (errorMessage.includes("whatsapp")) {
            newErrors.whatsapp_no =
              "This WhatsApp number is already registered";
          }

          if (Object.keys(newErrors).length > 0) {
            setFieldErrors(newErrors);
            return;
          }
        }

        toast.error(data.detail || "Something went wrong. Please try again.");
      } else {
        toast.error("Network error. Please check your connection.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // remove that field's previous error as soon as they start typing
    if (fieldErrors[name as keyof ErrorState]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ErrorState];
        return next;
      });
    }
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error if language is changed from default
    if (name === "language" && value !== "default" && fieldErrors.language) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.language;
        return next;
      });
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleCheckboxGroupChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value: optionValue, checked } = e.target;

    setFormData((prev) => {
      const newValue = checked
        ? [...(prev[name as keyof typeof prev] as string[]), optionValue]
        : (prev[name as keyof typeof prev] as string[]).filter(
            (v: string) => v !== optionValue
          );

      return { ...prev, [name]: newValue };
    });

    // Clear error if at least one option is selected
    if (fieldErrors[name as keyof ErrorState]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ErrorState];
        return next;
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ maxWidth: 800, mx: "auto", p: 3 }}
    >
      <Paper elevation={3} sx={{ p: 3 }}>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Typography variant="h6" gutterBottom>
          Morning Call Subscription Form
        </Typography>

        <CustomTextField
          name="gsc_id"
          label="GSC ID"
          value={formData.gsc_id}
          onChange={handleInputChange}
          error={Boolean(fieldErrors.gsc_id)}
          helperText={fieldErrors.gsc_id}
        />

        <CustomTextField
          name="name"
          label="Full Name"
          value={formData.name}
          onChange={handleInputChange}
          error={Boolean(fieldErrors.name)}
          helperText={fieldErrors.name}
        />

        <CustomTextField
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          error={Boolean(fieldErrors.email)}
          helperText={fieldErrors.email}
        />

        <CustomTextField
          name="phone_no"
          label="Phone Number"
          value={formData.phone_no}
          onChange={handleInputChange}
          error={Boolean(fieldErrors.phone_no)}
          helperText={fieldErrors.phone_no}
          placeholder="+77555555555"
        />

        <CustomTextField
          name="whatsapp_no"
          label="WhatsApp Number"
          value={formData.whatsapp_no}
          onChange={handleInputChange}
          error={Boolean(fieldErrors.whatsapp_no)}
          helperText={fieldErrors.whatsapp_no}
          placeholder="+4564554555"
        />

        <CustomSelect
          name="language"
          label="Language"
          value={formData.language}
          options={formSelectOptions.language}
          onChange={handleSelectChange}
          error={Boolean(fieldErrors.language)}
          helperText={fieldErrors.language}
          required
        />

        <CustomSelect
          name="timezone"
          label="Timezone"
          value={formData.timezone}
          options={formSelectOptions.timezone}
          onChange={handleSelectChange}
        />

        <CustomCheckboxGroup
          name="currency"
          label="Currency"
          options={formSelectOptions.currency}
          value={formData.currency}
          onChange={handleCheckboxGroupChange}
          error={Boolean(fieldErrors.currency)}
          helperText={fieldErrors.currency}
          required
        />

        <CustomCheckboxGroup
          name="unit"
          label="Unit"
          options={formSelectOptions.unit}
          value={formData.unit}
          onChange={handleCheckboxGroupChange}
          error={Boolean(fieldErrors.unit)}
          helperText={fieldErrors.unit}
          required
        />

        <CustomCheckboxGroup
          name="metal_type"
          label="Metal Type"
          options={formSelectOptions.metalType}
          value={formData.metal_type}
          onChange={handleCheckboxGroupChange}
          error={Boolean(fieldErrors.metal_type)}
          helperText={fieldErrors.metal_type}
          required
        />

        <Box sx={{ mt: 2 }}>
          <CustomCheckbox
            name="whatsapp_registration"
            label="WhatsApp Registration"
            checked={formData.whatsapp_registration}
            onChange={handleCheckboxChange}
          />

          <CustomCheckbox
            name="email_registration"
            label="Email Registration"
            checked={formData.email_registration}
            onChange={handleCheckboxChange}
          />
        </Box>

        {/* Status Messages */}
        {submitError && (
          <Typography color="error" sx={{ mt: 2 }}>
            {submitError}
          </Typography>
        )}

        {submitSuccess && (
          <Typography color="success.main" sx={{ mt: 2 }}>
            Registration successful!
          </Typography>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          sx={{ mt: 3 }}
          fullWidth
        >
          {submitting ? "Submitting..." : "Register"}
        </Button>
      </Paper>
    </Box>
  );
};

export default MorningCallSubscriptionTable;
