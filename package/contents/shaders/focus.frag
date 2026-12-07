#version 440

layout(location = 0) in vec2 qt_TexCoord0;
layout(location = 0) out vec4 fragColor;

layout(std140, binding = 0) uniform buf {
    mat4 qt_Matrix;
    float qt_Opacity;
    float time;
    
    vec2 resolution;
    vec2 mouse;

};

layout(binding = 1) uniform sampler2D source;

vec4 blur(int blurStrength);

const float TAU = 6.2831853;
float baseRadius = resolution.x / 10;
float maxRadius = baseRadius + 200;
float oscillationSize = 50;
int blurStrength = 10;

void main() {
    float t = time;
    
    vec4 pixel = texture(source, qt_TexCoord0);
    vec4 newPixel = vec4(0);

    if (blurStrength != 0) {
        newPixel = blur(blurStrength);
    }

    vec2 pixelPosition = vec2(qt_TexCoord0.x * resolution.x, qt_TexCoord0.y * resolution.y);

    float xDiff = (mouse.x - pixelPosition.x);
    float yDiff = (mouse.y - pixelPosition.y);
    float distanceFromMouseToPixel = sqrt(xDiff * xDiff + yDiff * yDiff);


    float intensityPerPixel = clamp((distanceFromMouseToPixel - baseRadius) / (maxRadius - baseRadius), 0, 1);
    pixel = mix(pixel, newPixel, intensityPerPixel);

    fragColor = vec4(pixel.rgb, pixel.a) * qt_Opacity;
}

vec4 blur(int blurStrength) {
    vec4 temp = vec4(0);

    for (float i = 0.0; i < blurStrength; i++) {
        for (float j = 0.0; j < blurStrength; j++) {
            temp += texture(source, qt_TexCoord0 + vec2((i - blurStrength / 2) / resolution.x, (j - blurStrength / 2) / resolution.y));
        }
    }

    return temp / (blurStrength * blurStrength);
}