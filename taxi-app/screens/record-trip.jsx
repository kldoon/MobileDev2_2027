import { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Button, StyleSheet, Pressable, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { ScrollView } from 'react-native';
import { Image } from 'react-native';

const ALBUM_NAME = 'Taxi-App';

const RecordTripScreen = () => {
  const nav = useNavigation();
  const [facing, setFacing] = useState('back');
  const cameraRef = useRef(null);
  const [zoom, setZoom] = useState(0);
  const [photos, setPhotos] = useState([]);

  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  const saveToAlbum = async (uri) => {
    try {
      const { granted } = await MediaLibrary.requestPermissionsAsync(false, ['photo']);
      if (!granted) {
        Alert.alert('Permission needed', 'Allow access to your gallery to save pictures.');
        return;
      }
      const asset = await MediaLibrary.createAssetAsync(uri);
      const album = await MediaLibrary.getAlbumAsync(ALBUM_NAME);
      if (album) {
        await MediaLibrary.addAssetsToAlbumAsync(asset, album, false);
      } else {
        await MediaLibrary.createAlbumAsync(ALBUM_NAME, asset, false);
      }
    } catch (error) {
      console.log("Failed to save picture to album " + error);
    }
  }

  const takePicture = async () => {
    try {
      const result = await cameraRef.current.takePictureAsync({ quality: 0.9, shutterSound: false });
      setPhotos([...photos, result]);
      console.log(result);
      await saveToAlbum(result.uri);
    } catch (error) {
      console.log("Failed to take picture " + error);
    }
  }

  return (
    <View style={styles.container}>
      <Button
        title="Go to Home"
        onPress={() => {
          // nav.navigate('driving');
          // For nested navigation we use the following
          nav.navigate('Home', { screen: 'driving', params: { example: 123 } });
        }}
      />
      <View style={styles.buttonsContainer}>
        <Pressable style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => { setZoom(z => ((z + 0.1) <= 1 ? (z + 0.1) : z)) }}>
          <Text style={styles.text}>+</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => { setZoom(z => ((z - 0.1) >= 0 ? (z - 0.1) : z)) }}>
          <Text style={styles.text}>-</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={takePicture}>
          <Text style={styles.text}>Take Picture</Text>
        </Pressable>
      </View>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} zoom={zoom} />
      <ScrollView style={styles.previewBar} horizontal>
        {
          photos.map(photo => <Image key={photo.uri} style={styles.previewImage} source={photo} />)
        }
      </ScrollView>
    </View>
  )
}

export default RecordTripScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 4,
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '100%'
  },
  button: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#b11e6f',
    width: 70,
    padding: 5,
    borderWidth: 1,
    borderColor: 'black'
  },
  text: {
    fontSize: 14,
    fontWeight: 'bold'
  },
  previewBar: {
    flex: 1,
    height: 100,
    width: '100%',
    flexDirection: 'row'
  },
  previewImage: {
    width: 100,
    height: 100,
    margin: 1
  }
});
