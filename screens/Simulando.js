import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  ScrollView,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Linking,
  Platform,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const COLORS = {
  BACKGROUND_GRADIENT: ['#0f2027', '#203a43', '#2c5364'],
  CARD: 'rgba(30, 39, 46, 0.9)',
  TEXT_MAIN: '#f5f6fa',
  TEXT_SUBTLE: '#b2bec3',
  BORDER: '#3c4043',
  ACCENT: '#74b9ff',
  WHITE: '#fff',
};

const Checkbox = ({ label, checked, onPress }) => (
  <Pressable style={styles.checkboxContainer} onPress={onPress}>
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <MaterialIcons name="check" size={16} color={COLORS.WHITE} />}
    </View>
    <Text style={styles.checkboxLabel}>{label}</Text>
  </Pressable>
);

const RadioButton = ({ label, selected, onPress }) => (
  <Pressable style={styles.radioContainer} onPress={onPress}>
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected && <View style={styles.radioInner} />}
    </View>
    <Text style={styles.radioLabel}>{label}</Text>
  </Pressable>
);

const RadioGroup = ({ options, selectedValue, onSelect }) => (
  <View style={styles.radioGroup}>
    {options.map((option) => (
      <RadioButton
        key={option.value}
        label={option.label}
        selected={selectedValue === option.value}
        onPress={() => onSelect(option.value)}
      />
    ))}
  </View>
);

const LinkButton = ({ url, label }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={styles.linkButtonContainer}
    >
      <Ionicons name="link-outline" size={18} color={pressed ? COLORS.WHITE : COLORS.ACCENT} />
      <Text style={[styles.linkText, pressed && { color: COLORS.WHITE }]}>{label}</Text>
    </Pressable>
  );
};

const CompraProducto = () => {
  const [formData, setFormData] = useState({
    producto: '',
    monto: '',
    cantidad: 1,
    fecha: '',
    notificaciones: false,
    guardarHistorial: true,
    categoria: 'A',
    metodoPago: 'tarjeta',
    opciones: { giftWrap: false, envioRapido: false, promocion: false },
    comentarios: '',
  });

  const toggleOpcion = (opcion) => {
    setFormData({
      ...formData,
      opciones: { ...formData.opciones, [opcion]: !formData.opciones[opcion] },
    });
  };

  const handleCompra = () => {
    const compraInfo = {
      ...formData,
      total: (parseFloat(formData.monto) || 0) * formData.cantidad,
      decision: parseFloat(formData.monto) > 0 ? 'Compra realizada' : 'No se realizó compra',
    };
    console.log('Resumen de compra:', compraInfo);
    alert(`¡${compraInfo.decision}!`);
  };

  return (
    <LinearGradient colors={COLORS.BACKGROUND_GRADIENT} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>🛒 Compra de Producto</Text>

        {/* Producto */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Producto</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="shopping-cart" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="Nombre del producto"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              value={formData.producto}
              onChangeText={(text) => setFormData({ ...formData, producto: text })}
            />
          </View>
        </View>

        {/* Monto */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Monto por unidad</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="attach-money" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="Monto"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              keyboardType="numeric"
              value={formData.monto}
              onChangeText={(text) => setFormData({ ...formData, monto: text })}
            />
          </View>
        </View>

        {/* Cantidad */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cantidad: {formData.cantidad}</Text>
          <Slider
            minimumValue={1}
            maximumValue={100}
            step={1}
            value={formData.cantidad}
            minimumTrackTintColor={COLORS.ACCENT}
            maximumTrackTintColor="#555"
            thumbTintColor={COLORS.ACCENT}
            onValueChange={(val) => setFormData({ ...formData, cantidad: val })}
          />
        </View>

        {/* Fecha */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Fecha de compra</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="date-range" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              value={formData.fecha}
              onChangeText={(text) => setFormData({ ...formData, fecha: text })}
            />
          </View>
        </View>

        {/* Categoría */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Categoría</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.categoria}
              dropdownIconColor={COLORS.ACCENT}
              style={{ color: COLORS.TEXT_MAIN }}
              onValueChange={(val) => setFormData({ ...formData, categoria: val })}
            >
              <Picker.Item label="Categoría A" value="A" />
              <Picker.Item label="Categoría B" value="B" />
              <Picker.Item label="Categoría C" value="C" />
            </Picker>
          </View>
        </View>

        {/* Método de pago */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Método de pago</Text>
          <RadioGroup
            options={[
              { label: 'Tarjeta', value: 'tarjeta' },
              { label: 'Efectivo', value: 'efectivo' },
              { label: 'Transferencia', value: 'transferencia' },
            ]}
            selectedValue={formData.metodoPago}
            onSelect={(val) => setFormData({ ...formData, metodoPago: val })}
          />
        </View>

        {/* Switches */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Preferencias</Text>
          <View style={styles.switchContainer}>
            <Text style={styles.textLabel}>Recibir notificaciones</Text>
            <Switch
              value={formData.notificaciones}
              onValueChange={(val) => setFormData({ ...formData, notificaciones: val })}
              trackColor={{ false: '#555', true: COLORS.ACCENT }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.switchContainer}>
            <Text style={styles.textLabel}>Guardar historial</Text>
            <Switch
              value={formData.guardarHistorial}
              onValueChange={(val) => setFormData({ ...formData, guardarHistorial: val })}
              trackColor={{ false: '#555', true: COLORS.ACCENT }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Checkboxes */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Opciones adicionales</Text>
          {Object.keys(formData.opciones).map((opcion) => (
            <Checkbox
              key={opcion}
              label={opcion.charAt(0).toUpperCase() + opcion.slice(1)}
              checked={formData.opciones[opcion]}
              onPress={() => toggleOpcion(opcion)}
            />
          ))}
        </View>

        {/* Comentarios */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Comentarios</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Escribe tus comentarios..."
            placeholderTextColor={COLORS.TEXT_SUBTLE}
            multiline
            numberOfLines={4}
            value={formData.comentarios}
            onChangeText={(text) => setFormData({ ...formData, comentarios: text })}
          />
        </View>

        {/* Enlace */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Documentación</Text>
          <LinkButton url="https://example.com" label="Ver documentación" />
        </View>

        {/* Botón final */}
        <TouchableOpacity onPress={handleCompra} style={styles.submitButton}>
          <LinearGradient colors={['#243B55', '#141E30']} style={styles.buttonGradient}>
            <Text style={styles.submitButtonText}>Confirmar compra</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContent: { padding: 20 },
  title: {
    color: COLORS.WHITE,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: { color: COLORS.ACCENT, fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d3436',
    borderRadius: 15,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },
  input: { flex: 1, height: 45, color: COLORS.TEXT_MAIN, paddingHorizontal: 10 },
  pickerContainer: {
    backgroundColor: '#2d3436',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    overflow: 'hidden',
  },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 6 },
  textLabel: { color: COLORS.TEXT_MAIN },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: COLORS.ACCENT,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: { backgroundColor: COLORS.ACCENT },
  checkboxLabel: { color: COLORS.TEXT_MAIN, fontSize: 15 },
  radioGroup: { flexDirection: 'column' },
  radioContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  radioOuterSelected: { borderColor: COLORS.ACCENT },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.ACCENT },
  radioLabel: { color: COLORS.TEXT_MAIN, fontSize: 15 },
  textArea: {
    backgroundColor: '#2d3436',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    padding: 10,
    color: COLORS.TEXT_MAIN,
    textAlignVertical: 'top',
  },
  linkButtonContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  linkText: { color: COLORS.ACCENT, marginLeft: 5, fontSize: 15, textDecorationLine: 'underline' },
  submitButton: { borderRadius: 20, overflow: 'hidden', marginTop: 10 },
  buttonGradient: { alignItems: 'center', justifyContent: 'center', height: 50, borderRadius: 20 },
  submitButtonText: { color: COLORS.WHITE, fontSize: 17, fontWeight: 'bold' },
});

export default CompraProducto;
