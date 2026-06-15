import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useState} from 'react';
import BaseHeader from '../../components/BaseHeader';
import Player from '../../components/Player';
import {PlaylistContext} from '../../context/PlaylistContext';
import PlaylistItem from './PlaylistItem';

const PlaylistScreen = () => {
  const {playlist} = useContext(PlaylistContext);
  const [index, setIndex] = useState(0);
  const safeIndex = playlist.length > 0 ? Math.min(index, playlist.length - 1) : 0;

  return (
    <View>
      <BaseHeader title="Playlist" />
      {playlist.length > 0 && (
        <Player
          videoId={playlist[safeIndex].youtube_id}
          onEnded={() => setIndex(idx => (idx + 1) % playlist.length)}
        />
      )}
      <FlatList
        data={playlist}
        overScrollMode="never"
        keyExtractor={({artist, name}) => artist + name}
        renderItem={({item, index: _index}) => (
          <PlaylistItem
            data={item}
            isFocused={safeIndex === _index}
            onPress={() => setIndex(_index)}
          />
        )}
        ListFooterComponent={<View style={{height: 400}} />}
      />
    </View>
  );
};

export default PlaylistScreen;

const styles = StyleSheet.create({});
