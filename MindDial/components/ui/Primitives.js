import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Modal,
  useWindowDimensions,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, font } from "../../theme/tokens";
import { figma } from "../../assets/figma";
export function Txt({
  children,
  size = 16,
  weight = "medium",
  color = colors.ink,
  style,
  ...props
}) {
  return (
    <Text
      {...props}
      style={[
        {
          fontFamily: font[weight],
          fontSize: size,
          lineHeight: size * 1.5,
          color,
          includeFontPadding: false,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Asset({ source, width = 24, height = width, style, ...props }) {
  return (
    <Image
      source={source}
      contentFit="contain"
      style={[{ width, height }, style]}
      {...props}
    />
  );
}
export function Button({
  title,
  onPress,
  disabled = false,
  loading = false,
  light = false,
  style,
  textStyle,
  compact = false,
  ...props
}) {
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: compact ? 50 : 58,
          paddingHorizontal: 18,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 12,
          backgroundColor: disabled
            ? colors.disabled
            : light
              ? colors.white
              : colors.action,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={light ? colors.blueText : "white"} />
      ) : (
        <Txt
          size={17}
          weight="bold"
          color={light ? colors.blueText : colors.white}
          style={textStyle}
        >
          {title}
        </Txt>
      )}
    </Pressable>
  );
}
export function Field({
  value,
  onChangeText,
  placeholder,
  secure = false,
  error = false,
  style,
  inputStyle,
  ...props
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View
      style={[
        styles.field,
        error && { borderWidth: 1, borderColor: colors.error },
        style,
      ]}
    >
      <TextInput
        {...props}
        accessibilityLabel={props.accessibilityLabel || placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.subtle}
        secureTextEntry={secure && !visible}
        autoCapitalize="none"
        autoCorrect={false}
        style={[styles.input, inputStyle]}
      />
      {secure && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
          onPress={() => setVisible((v) => !v)}
          style={styles.eye}
        >
          <Asset source={figma.login.imgEye} />
        </Pressable>
      )}
    </View>
  );
}
export function StatusPreview() {
  if (Platform.OS !== "web") return null;
  const a = figma.login;
  return (
    <View pointerEvents="none" style={styles.status}>
      <Txt weight="bold" size={17}>
        9:41
      </Txt>
      <View style={{ flexDirection: "row", gap: 7, alignItems: "center" }}>
        <Asset source={a.imgCellularConnection} width={19.2} height={12.23} />
        <Asset source={a.imgWifi} width={17.14} height={12.33} />
        <View
          style={{
            width: 25,
            height: 13,
            borderWidth: 1,
            borderColor: "#999",
            borderRadius: 4,
            padding: 2,
          }}
        >
          <View style={{ flex: 1, backgroundColor: "#000", borderRadius: 2 }} />
        </View>
        <Asset
          source={a.imgCap}
          width={1.33}
          height={4.04}
          style={{ marginLeft: -6 }}
        />
      </View>
    </View>
  );
}
export function HomeIndicator() {
  return Platform.OS === "web" ? (
    <View
      pointerEvents="none"
      style={{
        height: 21,
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: 8,
      }}
    >
      <View
        style={{
          width: 139,
          height: 5,
          borderRadius: 100,
          backgroundColor: "#000",
        }}
      />
    </View>
  ) : null;
}
export function Screen({
  children,
  background = colors.canvas,
  gradient,
  footer,
  scroll = true,
  contentStyle,
  keyboard = false,
  header,
}) {
  const insets = useSafeAreaInsets();
  const content = (
    <View style={{ flex: 1, minHeight: 0 }}>
      <StatusPreview />
      {header}
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[{ flexGrow: 1 }, contentStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, minHeight: 0 }, contentStyle]}>
          {children}
        </View>
      )}
      {footer}
      <HomeIndicator />
    </View>
  );
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: background,
        paddingTop: Platform.OS === "web" ? 0 : insets.top,
        paddingBottom: Platform.OS === "web" ? 0 : insets.bottom,
      }}
    >
      {gradient && (
        <LinearGradient
          colors={gradient}
          locations={gradient.length === 3 ? [0, 0.54, 1] : undefined}
          style={StyleSheet.absoluteFill}
        />
      )}
      {keyboard ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </View>
  );
}
export function Header({ title, onBack, logo = false, right }) {
  return (
    <View style={styles.header}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로"
          onPress={onBack}
          hitSlop={8}
          style={{
            height: 48,
            width: 28,
            justifyContent: "center",
            marginRight: 8,
          }}
        >
          <Asset
            source={figma["315:2702"].imgBack}
            style={{ transform: [{ scaleX: -1 }] }}
          />
        </Pressable>
      )}
      {logo ? (
        <Asset source={figma["267:17565"].imgLogo} width={126} height={24} />
      ) : (
        <Txt size={22} weight="bold" style={{ flex: 1 }}>
          {title}
        </Txt>
      )}
      {logo && <View style={{ flex: 1 }} />}
      {right}
    </View>
  );
}
export function Footer({ children }) {
  return <View style={{ padding: 20, paddingVertical: 16 }}>{children}</View>;
}
export function Card({ children, style }) {
  return (
    <View
      style={[
        { backgroundColor: "white", borderRadius: 20, padding: 16 },
        style,
      ]}
    >
      {children}
    </View>
  );
}
export function Badge({ children, blue = false }) {
  return (
    <View
      style={{
        alignSelf: "flex-start",
        backgroundColor: blue ? "#CFF8FE" : "#FFFBC1",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
      }}
    >
      <Txt size={13} weight="bold" color={blue ? colors.blueText : "#9B6100"}>
        {children}
      </Txt>
    </View>
  );
}
export function Ticket({ count, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"보유 티켓 " + count + "장"}
      onPress={onPress}
    >
      <LinearGradient
        colors={["#CFF8FE", "#FEFCC3"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ticket}
      >
        <Asset source={figma["267:17432"].imgTicket} width={20} />
        <Txt size={12} weight="semibold" color={colors.blueText}>
          {count}장
        </Txt>
      </LinearGradient>
    </Pressable>
  );
}
export function Segments({ items, value, onChange }) {
  return (
    <View style={styles.segments}>
      {items.map((item) => (
        <Pressable
          key={item.value}
          onPress={() => onChange(item.value)}
          accessibilityRole="tab"
          accessibilityState={{ selected: value === item.value }}
          style={[
            styles.segment,
            value === item.value && { backgroundColor: "white" },
          ]}
        >
          <Txt
            weight="semibold"
            color={value === item.value ? colors.ink : colors.subtle}
          >
            {item.label}
          </Txt>
        </Pressable>
      ))}
    </View>
  );
}
export function Empty({ title, description, action, label }) {
  return (
    <View
      style={{
        flex: 1,
        minHeight: 300,
        alignItems: "center",
        justifyContent: "center",
        padding: 28,
        gap: 8,
      }}
    >
      <Txt size={18} weight="semibold" style={{ textAlign: "center" }}>
        {title}
      </Txt>
      <Txt size={15} color={colors.muted} style={{ textAlign: "center" }}>
        {description}
      </Txt>
      {action && (
        <Button
          title={label}
          onPress={action}
          compact
          style={{ marginTop: 16 }}
        />
      )}
    </View>
  );
}
export function Dialog({
  visible,
  onClose,
  title,
  description,
  children,
  primary = "확인",
  onPrimary,
  secondary,
  bottom = false,
  busy = false,
}) {
  const { width } = useWindowDimensions();
  return (
    <Modal
      visible={visible}
      transparent
      animationType={bottom ? "slide" : "fade"}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: bottom ? "flex-end" : "center",
          backgroundColor: "rgba(0,0,0,0.4)",
        }}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityLabel="닫기"
          onPress={busy ? undefined : onClose}
        />
        <View
          accessibilityViewIsModal
          style={{
            width: Math.min(width - (bottom ? 0 : 64), bottom ? 402 : 338),
            padding: 20,
            paddingTop: bottom ? 14 : 24,
            borderRadius: bottom ? 20 : 16,
            backgroundColor: "white",
            gap: 12,
            marginBottom: bottom ? 0 : 0,
          }}
        >
          {bottom && (
            <View
              style={{
                width: 78,
                height: 4,
                backgroundColor: "#F0F0F0",
                alignSelf: "center",
                marginBottom: 10,
                borderRadius: 2,
              }}
            />
          )}
          <Txt
            size={bottom ? 20 : 22}
            weight="bold"
            style={{ textAlign: bottom ? "left" : "center" }}
          >
            {title}
          </Txt>
          {!!description && (
            <Txt
              size={15}
              color={colors.muted}
              style={{ textAlign: bottom ? "left" : "center" }}
            >
              {description}
            </Txt>
          )}
          {children}
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              marginTop: 8,
              paddingBottom: bottom ? 14 : 0,
            }}
          >
            {secondary && (
              <Button
                compact
                title={secondary}
                onPress={onClose}
                light
                style={{ flex: 1, backgroundColor: colors.field }}
                textStyle={{ color: colors.text }}
              />
            )}
            <Button
              compact
              title={primary}
              loading={busy}
              onPress={onPrimary || onClose}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  field: {
    height: 55,
    borderRadius: 12,
    backgroundColor: colors.field,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    paddingHorizontal: 16,
    fontFamily: font.medium,
    fontSize: 15,
    color: colors.text,
    ...Platform.select({ web: { outlineStyle: "none" } }),
  },
  eye: {
    width: 48,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  status: {
    height: 54,
    paddingHorizontal: 38,
    paddingLeft: 54,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header: {
    height: 56,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  ticket: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderWidth: 0.5,
    borderColor: "#CFF8FE",
  },
  segments: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 12,
    backgroundColor: colors.selected,
  },
  segment: {
    flex: 1,
    paddingVertical: 6,
    alignItems: "center",
    borderRadius: 10,
  },
});
