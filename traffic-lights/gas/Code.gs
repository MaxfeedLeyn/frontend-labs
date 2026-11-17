const SHEET_NAME = "TRAFFIC_LIGHTS";

function getSheet_() {
  const spreadsheetId =
    PropertiesService.getScriptProperties().getProperty("DB_SPREADSHEET_ID");

  if (!spreadsheetId) {
    throw new Error("DB_SPREADSHEET_ID is not configured");
  }

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    throw new Error("Sheet TRAFFIC_LIGHTS does not exist");
  }

  return sheet;
}

// Creates a JSON response.
function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

// Successful response.
function jsonOk_(data) {
  return json_({
    ok: true,
    data: data,
    error: null,
  });
}

// Error response.
function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: {
      code: code,
      message: message,
    },
  });
}

// Reads all traffic lights from Google Sheets.
function listTrafficLights_() {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();

  if (values.length === 0) {
    return [];
  }

  const headers = values[0];
  const idColumn = headers.indexOf("id");
  const signalColumn = headers.indexOf("current_signal");

  if (idColumn === -1 || signalColumn === -1) {
    throw new Error("Invalid spreadsheet structure");
  }

  return values
    .slice(1)
    .filter((row) => row[idColumn] !== "")
    .map((row) => ({
      id: String(row[idColumn]),
      currentSignal: String(row[signalColumn]),
    }));
}

// GET: retrieves the traffic lights collection.
function doGet(e) {
  try {
    const action = e?.parameter?.action;

    if (action !== "list") {
      return jsonError_("unknown_action", "Unsupported action");
    }

    return jsonOk_({
      trafficLights: listTrafficLights_(),
    });
  } catch (error) {
    return jsonError_("storage_error", error.message);
  }
}

// POST: updates the state of an existing traffic light.
function doPost(e) {
  let command;

  try {
    command = JSON.parse(e?.postData?.contents || "{}");
  } catch (error) {
    return jsonError_("bad_request", "Invalid JSON request body");
  }

  try {
    if (command.action !== "updateState") {
      return jsonError_("unknown_action", "Unsupported action");
    }

    const id = command.id;
    const currentSignal = command.currentSignal;

    if (!id || typeof id !== "string") {
      return jsonError_("invalid_id", "A valid id is required");
    }

    const allowedSignals = ["red", "yellow", "green"];

    if (!allowedSignals.includes(currentSignal)) {
      return jsonError_("invalid_signal", "Unsupported traffic-light signal");
    }

    const sheet = getSheet_();
    const values = sheet.getDataRange().getValues();

    const headers = values[0];
    const idColumn = headers.indexOf("id");
    const signalColumn = headers.indexOf("current_signal");

    if (idColumn === -1 || signalColumn === -1) {
      throw new Error("Invalid spreadsheet structure");
    }

    // Find the requested record.
    const rowIndex = values.findIndex(
      (row, index) => index > 0 && String(row[idColumn]) === id,
    );

    if (rowIndex === -1) {
      return jsonError_("not_found", "Traffic light not found");
    }

    // Update only the current_signal column.
    sheet.getRange(rowIndex + 1, signalColumn + 1).setValue(currentSignal);

    // Return the updated record.
    const updatedRecord = {
      id: id,
      currentSignal: currentSignal,
    };

    return jsonOk_({
      trafficLight: updatedRecord,
    });
  } catch (error) {
    return jsonError_("storage_error", error.message);
  }
}
