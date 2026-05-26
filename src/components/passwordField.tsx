import React, { JSX, useState } from "react";

import { Input } from "./ui/input";

import { Button } from "./ui/button";
import { Eye, EyeOff } from "lucide-react";
import { InputField, InputFieldProps } from "./inputField";

const InputCustom = ({ ...restProps }: React.ComponentProps<"input">) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...restProps} type={show ? "text" : "password"} />
      <Button
        type="button"
        variant="ghost"
        className="absolute top-0.5 right-0.5 w-8 h-8 text-primary"
        onClick={() => setShow((prev) => !prev)}
      >
        {show ? <Eye /> : <EyeOff />}
      </Button>
    </div>
  );
};

export const PasswordField = (
  props: Omit<InputFieldProps, "type">,
): JSX.Element => {
  return <InputField {...props} InputCustom={InputCustom} />;
};
