import {MMUtil} from "mmcore";
import {AppToastActionProps, AppToastProps} from "mmcore-ui";
import Toast from "react-native-toast-message";


const UIToastPropsDefault: Partial<AppToastProps> = {
    position: "top",
    visibilityTimeMS: 5000,
    autoHide: true,
    theme: "light",
}

export function DefaultToastBox(props: AppToastProps) {
    let _props: AppToastProps = MMUtil.setPropsDefault<AppToastProps>(props, UIToastPropsDefault)
    return (
        <Toast
            position={_props.position}
            visibilityTime={_props.visibilityTimeMS}
            autoHide={_props.autoHide}
            topOffset={35}
        />
    )
}

export function defaultToastAction(props: AppToastActionProps) {
    Toast.show({
        type: props.type,
        text1: props.message,
        swipeable: props.swipeToClose,
        position: props.position,
        autoHide: props.autoHide,
        visibilityTime: props.visibilityTimeMS,
        onHide: () => {
            if (props.onClose) {
                props.onClose(props.actionData)
            }
        },
        onPress: () => {
            if (props.onAction) {
                props.onAction(props.actionData)
            }
        }
    })
}