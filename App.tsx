import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, { useState } from 'react';
import { Formik } from 'formik';
import { validationSchema } from './utils/validationSchema.ts';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { generatePassword } from './utils/generatePassword.ts';

export default function App() {
  const [password, setPassword] = useState('');
  const [isPasswordGenerated, setIsPasswordGenerated] = useState(false);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.headingText}>Password Generator</Text>
        <Formik
          initialValues={{
            passwordLength: '',
            isLowerCaseSelected: false,
            isUpperCaseSelected: false,
            isNumberSelected: false,
            isSymbolSelected: false,
          }}
          validationSchema={validationSchema}
          onSubmit={values => {
            setPassword(
              generatePassword(
                Number(values.passwordLength),
                values.isLowerCaseSelected,
                values.isUpperCaseSelected,
                values.isNumberSelected,
                values.isSymbolSelected,
              ),
            );
            setIsPasswordGenerated(true);
            Keyboard.dismiss();
          }}
        >
          {({
            values,
            errors,
            handleChange,
            isValid,
            handleSubmit,
            handleReset,
            setFieldValue,
          }) => (
            <View style={styles.inputFieldParentContainer}>
              <View style={styles.inputContainer}>
                <View>
                  <Text style={styles.fieldsText}>Password Length: </Text>
                  {(errors.passwordLength && (
                    <Text style={styles.errorText}>
                      {errors.passwordLength}
                    </Text>
                  )) ||
                    (errors.isLowerCaseSelected && (
                      <Text style={styles.errorText}>
                        {errors.isLowerCaseSelected}
                      </Text>
                    ))}
                </View>
                <TextInput
                  value={values.passwordLength}
                  onChangeText={handleChange('passwordLength')}
                  placeholder="Enter Length"
                  style={styles.inputStyle}
                  placeholderTextColor={'#efefef'}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.inputFieldsContainer}>
                <Text style={styles.fieldsText}>
                  Include LowerCase Letters{' '}
                </Text>
                <BouncyCheckbox
                  size={25}
                  fillColor="#37c51fff"
                  innerIconStyle={{ borderWidth: 2 }}
                  isChecked={values.isLowerCaseSelected}
                  onPress={() => {
                    setFieldValue(
                      'isLowerCaseSelected',
                      !values.isLowerCaseSelected,
                    );
                    Keyboard.dismiss();
                  }}
                />
              </View>
              <View style={styles.inputFieldsContainer}>
                <Text style={styles.fieldsText}>
                  Include UpperCase Letters{' '}
                </Text>
                <BouncyCheckbox
                  size={25}
                  fillColor="#b21fc5ff"
                  innerIconStyle={{ borderWidth: 2 }}
                  isChecked={values.isUpperCaseSelected}
                  onPress={() => {
                    setFieldValue(
                      'isUpperCaseSelected',
                      !values.isUpperCaseSelected,
                    );
                    Keyboard.dismiss();
                  }}
                />
              </View>
              <View style={styles.inputFieldsContainer}>
                <Text style={styles.fieldsText}>Include Numbers </Text>
                <BouncyCheckbox
                  size={25}
                  fillColor="#2b96b6ff"
                  innerIconStyle={{ borderWidth: 2 }}
                  isChecked={values.isNumberSelected}
                  onPress={() => {
                    setFieldValue('isNumberSelected', !values.isNumberSelected);
                    Keyboard.dismiss();
                  }}
                />
              </View>
              <View style={styles.inputFieldsContainer}>
                <Text style={styles.fieldsText}>Include Symbols </Text>
                <BouncyCheckbox
                  size={25}
                  fillColor="#da4a11ff"
                  innerIconStyle={{ borderWidth: 2 }}
                  isChecked={values.isSymbolSelected}
                  onPress={() => {
                    setFieldValue('isSymbolSelected', !values.isSymbolSelected);
                    Keyboard.dismiss();
                  }}
                />
              </View>
              <View style={styles.buttonParentContainer}>
                <TouchableOpacity
                  style={
                    isValid
                      ? [styles.buttonStyle, styles.generateButtonStyle]
                      : [styles.buttonStyle, styles.disabledGenerateButtonStyle]
                  }
                  onPress={handleSubmit}
                  disabled={!isValid}
                >
                  <Text
                    style={
                      isValid ? styles.fieldsText : styles.disabledButtonText
                    }
                  >
                    Generate
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.buttonStyle, styles.resetButtonStyle]}
                  onPress={() => {
                    handleReset();
                    setIsPasswordGenerated(false);
                  }}
                >
                  <Text style={styles.fieldsText}>Reset</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
        {isPasswordGenerated && (
          <View style={styles.passwordContainer}>
            <Text selectable={true} style={styles.passwordStyle}>
              {password}
            </Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: '#2b2b2b',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 5,
    gap: 40,
  },
  headingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#efefef',
  },
  inputFieldParentContainer: {
    width: '100%',
    padding: 8,
    gap: 18,
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  inputFieldsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputStyle: {
    color: '#efefef',
    fontSize: 18,
    backgroundColor: '#787272ff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 7,
    opacity: 0.8,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
  },
  fieldsText: {
    color: '#efefef',
    fontSize: 18,
  },
  buttonParentContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 30,
  },
  buttonStyle: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 10,
  },
  generateButtonStyle: {
    backgroundColor: '#1db1d6ff',
  },
  resetButtonStyle: {
    backgroundColor: '#c51f38ff',
  },
  disabledGenerateButtonStyle: {
    backgroundColor: '#1db1d6ff',
    opacity: 0.5,
  },
  disabledButtonText: {
    color: '#efefef',
    opacity: 0.5,
    fontSize: 18,
  },
  passwordContainer: {
    width: '100%',
    padding: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    opacity: 0.8,
  },
  passwordStyle: {
    width: '100%',
    textAlign: 'center',
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 20,
    backgroundColor: '#787272ff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },
});
