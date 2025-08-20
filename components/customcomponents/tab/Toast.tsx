import ToastMessage from "react-native-toast-message";

export class GenericToast {
  static show(options: {
    type?: "success" | "error" | "info";
    title?: string;
    message?: string;
    visibilityTime?: number;
    position?: "top" | "bottom";
    autoHide?: boolean;
    topOffset?: number;
    bottomOffset?: number;
    keyboardOffset?: number;
    onShow?: () => void;
    onHide?: () => void;
    onPress?: () => void;
  }) {
    const {
      type = "success",
      title = "",
      message = "",
      visibilityTime = 4000,
      position = "top",
      autoHide = true,
      topOffset = 50,
      bottomOffset = 40,
      keyboardOffset = 10,
      onShow,
      onHide,
      onPress,
    } = options;

    ToastMessage.show({
      type,
      text1: title,
      text2: message,
      position,
      visibilityTime, // 👈 this controls how long toast stays
      autoHide,
      topOffset,
      bottomOffset,
      keyboardOffset,
      onShow,
      onHide,
      onPress,
    });
  }

  static success(options: { title?: string; message?: string; duration?: number }) {
    this.show({
      type: "success",
      title: options.title || "Success",
      message: options.message || "Operation completed successfully",
      visibilityTime: options.duration || 4000, // 👈 map duration here
    });
  }

  static error(options: { title?: string; message?: string; duration?: number }) {
    this.show({
      type: "error",
      title: options.title || "Error",
      message: options.message || "Something went wrong",
      visibilityTime: options.duration || 4000,
    });
  }

  static info(options: { title?: string; message?: string; duration?: number }) {
    this.show({
      type: "info",
      title: options.title || "Info",
      message: options.message || "Information",
      visibilityTime: options.duration || 4000,
    });
  }

  static warning(options: { title?: string; message?: string; duration?: number }) {
    this.show({
      type: "info", // still using info unless you define custom config
      title: options.title || "Warning",
      message: options.message || "Warning message",
      visibilityTime: options.duration || 4000,
    });
  }

  static hide() {
    ToastMessage.hide();
  }
}

export default GenericToast;
