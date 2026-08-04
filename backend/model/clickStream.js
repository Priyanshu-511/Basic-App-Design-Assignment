const mongoose = require("mongoose");

const ClickStream = new mongoose.Schema(
    {
        time: {
            type: Date,
            required: true,
            unique: true,
            index: true,
        },

        eventContext: {
            type: String,
            required: true,
            trim: true,
        },

        component: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },

        eventName: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },

        description: {
            type: String,
            required: true,
        },

        origin: {
            type: String,
            enum: ["web", "ws", "cli"],
            required: true,
        },

        ipAddress: {
            type: String,
            trim: true,
            default: null,
            validate: {
                validator: function (v) {
                    if (!v) return true;
                    const ipv4 = /^(\d{1,3}\.){3}\d{1,3}$/;
                    const ipv6 = /^[a-fA-F0-9:]+$/;
                    return ipv4.test(v) || ipv6.test(v);
                },
                message: (props) => `${props.value} is not a valid IP address`,
            },
        },

        userId: {
            type: String,
            index: true,
        },

        courseId: {
            type: String,
            index: true,
        },

        courseModuleId: {
            type: String,
            index: true,
        },
    },
    {
        timestamps: true,
        collection: "moodle_logs",
    }
);

ClickStream.index({ courseId: 1, time: -1 });
ClickStream.index({ userId: 1, time: -1 });
ClickStream.index({ component: 1, eventName: 1 });

module.exports = mongoose.model("ClickStream", ClickStream);