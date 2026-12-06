import QtQuick
import QtQuick.Dialogs
import QtQuick.Layouts
import QtQuick.Controls as QQC2
import org.kde.kirigami as Kirigami

Kirigami.FormLayout {
    id: root
    twinFormLayouts: parentLayout
    property alias formLayout: root

    property alias cfg_Image: imageField.text


    RowLayout {
        Kirigami.FormData.label: "Image:"
        
        QQC2.TextField {
            id: imageField
            placeholderText: "file:///path/to/image.png :3 you can do it"
        }

        QQC2.Button {
            text: "Click Me!!!"
            onClicked: imageDialog.open()
        }
    }

    FileDialog {
        id: imageDialog
        title: "Select the Wallpaper boss"
        nameFilters: ["Images (*.png *.jpg *.jpeg *.webp)"]
        onAccepted: imageField.text = selectedFile
    }
}