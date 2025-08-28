// declarations.d.ts

declare module "react-native-get-sms-android" {
  export type SMS = {
    address: string;
    body: string;
    date?: string;
  };

  export default class SmsAndroid {
    static list(
      filter: string,
      failureCallback: (error: string) => void,
      successCallback: (count: number, smsList: string) => void
    ): void;
  }
}

declare module "react-native-call-log" {
  export type CallLog = {
    phoneNumber?: string;
    timestamp?: number;
    duration?: number;
    type?: string;
  };

  export default class CallLogs {
    static load(limit?: number): Promise<CallLog[]>;
  }
}

declare module "react-native-progress" {
  import * as React from "react";
  import { ViewStyle, TextStyle } from "react-native";

  export interface BarProps {
    progress: number;
    width?: number | null;
    height?: number;
    color?: string;
    unfilledColor?: string;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    style?: ViewStyle;
    indeterminate?: boolean;
    indeterminateAnimationDuration?: number;
    animationType?: "decay" | "spring" | "timing";
    useNativeDriver?: boolean;
  }

  export interface CircleProps extends BarProps {
    size?: number;
    thickness?: number;
    showsText?: boolean;
    formatText?: (progress: number) => string;
    textStyle?: TextStyle;
    strokeCap?: "butt" | "round" | "square";
  }

  export class Bar extends React.Component<BarProps> {}
  export class Circle extends React.Component<CircleProps> {}
  export class Pie extends React.Component<CircleProps> {}
}
