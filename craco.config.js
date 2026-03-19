const CracoLessPlugin = require("craco-less");

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessLoaderOptions: {
          lessOptions: {
            modifyVars: {
              "@primary-color": " #cc363f", // primary color for all components
              "@link-color": "#1890ff", // link color
              "@success-color": "87C89E", // success state color
              "@warning-color": " #faad14", // warning state color
              "@error-color": "#f5222d", // error state color
              "@font-size-base": " 14px", // major text font size
              "@heading-color": "rgba(0, 0, 0, 0.85)", // heading text color
              "@text-color": "rgba(0, 0, 0, 0.65)", // major text color
              "@text-color-secondary": "rgba(0, 0, 0, 0.45)", // secondary text color
              "@disabled-color": "#cc363f", // disable state color
              "@border-radius-base": "2px", // major border radius
              "@border-color-base": "#d9d9d9", // major border color
              "@box-shadow-base": "none", // major shadow for layers
              "@slider-handle-color-hover": "#cc363f",
              "@slider-handle-focus": "none",
              "@slider-handle-color-focus-shadow": "none",
              "@slider-rail-background-color-hover":"rgba(229, 229, 229, 1)",
              "@slider-rail-background-color":"rgba(229, 229, 229, 1)",
              "@slider-track-background-color": "#cc363f",
              "@slider-track-background-color-hover": "none",
              "@slider-dot-border-color-active":"#cc363f",
              "@progress-default-color":"rgba(72,72,72,1)",
              "@progress-remaining-color":"rgba(196,196,196,1)",
              "@steps-background":"rgba(196,196,196,1)",
              "@steps-small-icon-size":"0px",
              "@steps-vertical-tail-width":"16px",
              "@anchor-bg": "none",
              "@anchor-color":"#cc363f"
            },
            javascriptEnabled: true,
          },
        },
      },
    },
  ],
};
