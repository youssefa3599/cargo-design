// Mock for @lottiefiles/dotlottie-react
// This prevents Jest from trying to parse the ES module version

import React from 'react';

export const DotLottieReact = ({ className, style, ...props }) => {
  return React.createElement('div', {
    className,
    style,
    'data-testid': 'dotlottie-mock',
    ...props
  });
};

export const DotLottieWorkerReact = ({ className, style, ...props }) => {
  return React.createElement('div', {
    className,
    style,
    'data-testid': 'dotlottie-worker-mock',
    ...props
  });
};

export const setWasmUrl = (url) => {
  // Mock function
};

export default DotLottieReact;