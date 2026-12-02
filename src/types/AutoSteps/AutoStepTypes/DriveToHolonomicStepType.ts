import {Route} from "@mui/icons-material";
import AutoStepType from "../AutoStepType.ts";
import {DEFAULT_POSE} from "../../Pose.ts";
import {poseToString} from "../../../utils/toString.ts";

export const DriveToHolonomicStepType: AutoStepType = {
    id: "driveToHolonomic",
    name: "Drive To Holonomic",

    pathType: "linear",
    color: "primary.main",
    backgroundColor: "#19333d",
    icon: Route,

    getPose: (step) => step.pose ?? DEFAULT_POSE,
    generateCode: (step) => {
        const pose = step.pose ?? DEFAULT_POSE;
        return [
            `autoBuilder.driveToHolonomic(${poseToString(pose)})->startSync();`
        ];
    }
}
export default DriveToHolonomicStepType;