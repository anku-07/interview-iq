import { CustomSelectStyled } from "@/styles/StyledComponents/CustomSelectStyled";
import type { ComponentProps } from "react";

const CustomSelect = (props: ComponentProps<typeof CustomSelectStyled>) => {
  return <CustomSelectStyled {...props}></CustomSelectStyled>;
};

export default CustomSelect;
