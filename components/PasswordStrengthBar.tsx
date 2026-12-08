import { ZxcvbnResult } from "@zxcvbn-ts/core";

export default function passwordStrengthBar({
    result,
}: {
    result: ZxcvbnResult | null;
}) {
    const strengthColor = () => {
        if (!result) {
            return "bg-red-500";
        }
        switch (result.score) {
            case 0:
                return "bg-red-500";
            case 1:
                return "bg-orange-500";
            case 2:
                return "bg-amber-500";
            case 3:
                return "bg-green-400";
            case 4:
                return "bg-emerald-400";
        }
    };
    const width = () => {
        if (!result) {
            return "w-0";
        }
        if (result.password.length == 0) {
            return "w-0";
        }
        switch (result.score) {
            case 0:
                return "w-1/5";
            case 1:
                return "w-2/5";
            case 2:
                return "w-3/5";
            case 3:
                return "w-4/5";
            case 4:
                return "w-full";
        }
    };
    return (
        <div className="bg-slate-300 rounded-full w-full h-4 overflow-hidden">
            <div
                className={`h-full ${strengthColor()} ${width()} transition-all`}
            ></div>
        </div>
    );
}
