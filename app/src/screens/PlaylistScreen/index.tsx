import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import BaseHeader from '../../components/BaseHeader';
import Player from '../../components/Player';
import {PlaylistContext} from '../../context/PlaylistContext';
import PlaylistItem from './PlaylistItem';

const PlaylistScreen = () => {
  const {playlist} = useContext(PlaylistContext);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (playlist.length > 0 && index >= playlist.length) {
      setIndex(playlist.length - 1);
    }
  }, [playlist.length, index]);

  return (
    <View>
      <BaseHeader title="Playlist" />
      {playlist.length > 0 && (
        <Player
          videoId={playlist[index].youtube_id}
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
            isFocused={index === _index}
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
