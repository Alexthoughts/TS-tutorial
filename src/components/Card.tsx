import React from "react";
import { useState } from "react";

export enum CardVariant {
  outlines = "outlined",
  primary = "primary",
}

interface CardProps {
  width: string;
  //?-> not mandatory
  height?: string;
  children?: React.ReactChild | React.ReactNode;
  //variant = как в бутстрап, кнопка круглая или квадратная
  variant: CardVariant;
  onClick: (str: string) => void; //number, string...
}

// function Card({ width, height, children }: CardProps) {
//   return (
//     <div style={{ width, height, background: "gray", border: "1px solid black" }}>
//       {children}
//     </div>
//   );
// }

const Card: React.FunctionComponent<CardProps> = ({
  width,
  height,
  variant,
  onClick,
  children,
}) => {
  const [state, setState] = useState("string");
  return (
    <div
      style={{
        width,
        height,
        background: variant === CardVariant.primary ? "lightgray" : "",
        border: variant === CardVariant.outlines ? "1px solid black" : "none",
      }}
      onClick={() => onClick(state)}
    >
      {children}
    </div>
  );
};

export default Card;
