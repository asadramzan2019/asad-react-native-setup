import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  isPassword = false,
  rightIcon = null,
  isPhone = false,
  keyboardType = 'default',
}) => {
  const [hidePassword, setHidePassword] = useState(isPassword);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        {isPhone && (
          <View style={styles.phonePrefix}>
            <Text style={styles.flagText}>🇬🇧 ⌄</Text>
          </View>
        )}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidePassword}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setHidePassword(!hidePassword)}
            style={styles.iconContainer}
          >
            <Text style={styles.iconText}>{hidePassword ? '👁️‍🗨️' : '👁️'}</Text>
          </TouchableOpacity>
        )}

        {!isPassword && rightIcon && (
          <View style={styles.iconContainer}>
            <Text style={styles.iconText}>{rightIcon}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    height: 48,
    paddingHorizontal: 14,
  },
  phonePrefix: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
    paddingRight: 10,
    marginRight: 10,
    height: '100%',
  },
  flagText: {
    fontSize: 14,
    color: '#374151',
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  iconContainer: {
    paddingLeft: 8,
  },
  iconText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});

export default CustomInput;
