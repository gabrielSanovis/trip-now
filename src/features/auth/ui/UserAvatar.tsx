import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Pressable,
  Image,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';
import { AppText } from '@shared/ui/typography';
import { useAuth } from '../hooks/use-auth';

/**
 * Displays the logged-in user's avatar (photo or initials).
 * Tapping it opens a small popover with the Logout option.
 */
export const UserAvatar: React.FC = () => {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const [menuVisible, setMenuVisible] = useState(false);

  if (!user) return null;

  const initial = (user.displayName ?? user.email ?? '?')[0].toUpperCase();

  const avatarStyle: ViewStyle = {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const menuStyle: ViewStyle = {
    position: 'absolute',
    top: 52,
    right: 16,
    backgroundColor: theme.colors.surfaceRaised,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    minWidth: 160,
    zIndex: 100,
    ...theme.shadows.md,
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setMenuVisible(true)}
        style={avatarStyle}
        activeOpacity={0.8}
      >
        {user.photoURL ? (
          <Image
            source={{ uri: user.photoURL }}
            style={StyleSheet.absoluteFillObject}
          />
        ) : (
          <AppText variant="label" style={{ color: theme.colors.textOnPrimary }}>
            {initial}
          </AppText>
        )}
      </TouchableOpacity>

      <Modal
        transparent
        visible={menuVisible}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setMenuVisible(false)}
        >
          <View style={menuStyle}>
            <AppText
              variant="caption"
              style={{ color: theme.colors.textSecondary, marginBottom: theme.spacing.xs }}
            >
              {user.email ?? user.displayName}
            </AppText>
            <TouchableOpacity
              onPress={async () => {
                setMenuVisible(false);
                await logout();
              }}
              style={[styles.menuItem, { borderTopColor: theme.colors.border }]}
            >
              <AppText variant="label" style={{ color: theme.colors.error }}>
                Sair da conta
              </AppText>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  menuItem: {
    paddingTop: 10,
    borderTopWidth: 1,
  },
});
