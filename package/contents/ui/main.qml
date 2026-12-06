
import QtQuick
import org.kde.plasma.plasmoid

WallpaperItem {
    id: root

    Rectangle {
        anchors.fill: parent
        color: "black"
    }
    
    Image {
        id: desktopImage
        anchors.fill: parent
        
        // qmllint disable missing-property
        source: root.configuration.Image
        
        fillMode: Image.PreserveAspectCrop
        asynchronous: true

        visible: false
    }

    ShaderEffect {
        id: focusEffect

        fragmentShader: Qt.resolvedUrl("../shaders/focus.frag.qsb")
        anchors.fill: parent
        
        property var source: desktopImage
        property real time: 0
        property point mouse: hover.point.position
        property size resolution: Qt.size(width, height)

        HoverHandler {
            id: hover
        }
    }

    FrameAnimation {
        running: true
        onTriggered: 
        {
            focusEffect.time += frameTime
        }
    }
}