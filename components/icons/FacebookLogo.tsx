import * as React from "react"
import Svg, { Path, Rect } from "react-native-svg"

interface FacebookLogoProps {
  size?: number;
}

function FacebookLogo({ size = 24 }: FacebookLogoProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
    >
      <Rect width={32} height={32} rx={4} fill="#1877F2" />
      <Path
        d="M21.92 16.14h-3.86v11.12h-4.67V16.14h-2.5v-4.08h2.5v-2.8c0-2.08 1.03-5.26 5.26-5.26h3.42v4.08h-2.1c-.62 0-1.52.3-1.52 1.6v2.38h3.7l-.55 4.08z"
        fill="#fff"
      />
    </Svg>
  )
}

export default FacebookLogo