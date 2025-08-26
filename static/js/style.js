$(document).ready(function () {
  $("#hamburger").click(function () {
    $('#toggleSidebar').slideToggle();
    console.log("working");
  });

  $(document).on('click', '.show-password', function () {
    const eye = $(this);
    const input = eye.parent('div').find('input');
    DisplayPassword(input, eye);
  });

  function DisplayPassword(input, eye) {
    const eyeClass = eye.hasClass('fa-eye');
    input.attr('type', eyeClass ? 'text' : 'password');
    eye.removeClass(eyeClass ? 'fa-eye' : 'fa-eye-slash');
    eye.addClass(eyeClass ? 'fa-eye-slash' : 'fa-eye');
  }

  $(document).on('change', '.cls-file-upload', function () {
    let obj = $(this);
    Common.UploadFileAndSet(obj);
  });
});


function CheckIsNull(_value) {
  try {
    _value = _value.toString();
    _value = _value.trim();
    return _value == null ||
      typeof _value == "undefined" ||
      _value == "null" ||
      _value.length == 0
      ? true
      : false;
  } catch (e) {
    return true;
  }
}

function CheckIsNotNull(_value) {
  return !CheckIsNull(_value);
}

function CheckIsNullAndReplace(_value, _replace) {
  return !CheckIsNull(_value) ? _value : _replace;
}

String.prototype.IsValidEmail = function () {
  let regex = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;
  let email = this;
  try {
    return regex.test(email);
  } catch (e) {
    return false;
  }
}

// THE SOLE PURPOSE OF USING THIS METHOD IS TO VALIDATE THE FORM IN THE GIVEN CONDITIONS.
/*
 * use class name to perform actions on each controls. '.validate'
 * 
 *The following is a list of the validation checks:
==> data-is-requried:
        determining if an element is necessary and, if so, determining whether its value is null
    Example:
        data-is-requried="true" || data-is-requried="false" default = false

==> data-regex:
        Checking the element's "regex" property and, if it does, determining if the value complies with the given regex
    Example:
        data-regex='^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$';

==> data-min-length || data-max-length  :
        Checking the element's "max-length" and "min-length" data properties to see whether they exist and, if so, if their values fall within the given range
    Example:
        data-min-length="3" || data-max-length="6" both property is optional. means unlimited

==> data-min-value || data-max-value && type='number':
        determining if the element is of the "number" data type and, if it is, determining whether its value is within the parameters of the "max-value" and "min-value" data attributes.
    Example:
        data-min-value="3" || data-max-value="6" both property is optional. means unlimited

==> type='password' && data-confirm-password
        determining if the element is of the "password" data type and, if it is, comparing its value to the portion given by the data property "confirm-password".
    Example:
        data-confirm-password="#ConfirmPasswordId"

==> data-message:
        Using the data-message functionality, programmers may create a unique error message in the event of an unforeseen circumstance.
    Example:
        data-message="This is custom message"


==> data-name:
        This function allows the programmer to give each message a special name.
    Example:
        data-name="First Name"
        
The function returns the result object, which has a "status" property that is set to "true" in the event that all validation checks succeed and "false" in the event that any of them do not. The result object's "message" field is set to an error message outlining the validation mistake.

 * */
function IsValid(form) {
  let result = {
    status: true,
    message: ""
  };
  try {
    let validate = form.find('.validate');
    if (validate.length > 0) {
      validate.each(function () {
        let obj = $(this);

        var errorDiv = form.find(`#${obj.attr('id')}-div`);
        if (errorDiv.length > 0) {
          errorDiv.remove();
        }
        const name = CheckIsNullAndReplace(obj.data('name'), obj.attr('id'));
        let status = true;
        let message = "";
        let isRequired = CheckIsNullAndReplace(obj.data('is-required'), false);
        let type = CheckIsNullAndReplace(obj.attr('type'), 'text');

        /*WHEN YOU WANT TO APPLY REGEX YOU NEEED THIS PROPERTIES*/
        let regex = CheckIsNullAndReplace(obj.attr('regex'), '');

        /*WHEN YOU WANT TO SET MAXIMUM AND MINIMUM LENGTH YOU NEEED THIS PROPERTIES
        THIS PROPERTY VALUE WORKS ONLY TYPE TEXT OR PASSWORD ONLY
        */
        let maxLength = obj.data('max-length');
        let minLength = obj.data('min-length');


        /*WHEN YOU WANT TO MAXIMUM AND MINIMUM VALUE IN NUMBERS
         * THIS CONDITIONS WORKS ONLY IN TYPE NUMBER ONLY*/
        let maxValue = obj.data('max-value');
        let minValue = obj.data('min-value');

        if (isRequired && CheckIsNull(obj.val())) {
          status = false;
          message = `${name} field is requried.`;
        }

        if (status) {
          /* WRITE ALL CONDITION AHEAD OF THIS LINES */
          /// REGION  REGEX
          if (status && CheckIsNotNull(obj.data('regex'))) {
            if (CheckIsNull(obj.data('regex-sample'))) {
              status = false;
              message = "Developer provide regex sample to ease of use for end user.";
            }
            else {
              let regex = new RegExp(obj.data('regex'));
              status = regex.test(obj.val());
              if (!status) {
                message = `${name} should be something like ${obj.data("regex-sample")} for example.`;
              }
            }
          }
          //END REGION REGEX

          // REGION MIN LENGTH
          if (status) {
            if (CheckIsNotNull(maxLength)) {
              if (obj.val().length > maxLength) {
                status = false;
                message = `${name} length must be lessthen ${maxLength} length`;
              }
            }
            if (CheckIsNotNull(minLength)) {
              if (obj.val().length < minLength) {
                status = false;
                message = `${name} length must be greater then ${minLength} length`;
              }
            }
          }
          // END REGION LENGTH

          ///REGION NUMBER VALUES
          /// BUT THIS CONDITION OWRKS ONLY NUMBER FORMAT
          if (status && type == 'number') {
            if (CheckIsNotNull(maxValue)) {
              if (obj.val() > maxValue) {
                status = false;
                message = `${name} must be lessthen ${maxValue}`;
              }
            }
            if (CheckIsNotNull(minValue)) {
              if (obj.val() < minValue) {
                status = false;
                message = `${name} must be greater then ${minValue}`;
              }
            }
          }
          /// END REGION LENGTH

          ///REGION PASSWORD
          if (status && type == 'password') {
            let ConfirmPassword = $(`${obj.data('confirm-password')}`);
            if (ConfirmPassword.length > 0) {
              status = (obj.val() == ConfirmPassword.val());
              if (!status) {
                message = "Password and confirm password must be equal";
              }
            }
            ///END REGION PASSWORD
          }
        }
        if (!status) {
          obj.after(`<div id='${obj.attr('id')}-div' style="color: #ff0a0aeb;text-align: left;font-weight: 900;;">${CheckIsNullAndReplace(obj.data('message'), message)}</div >`);
          result.status = status;
        }
      });
    }
  }
  catch (e) {
    result.status = false;
    result.message = e.message;
  }
  return result;
}
