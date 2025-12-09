import { useState } from "react";
import { useTheme } from "./ThemeContext";
import { Settings } from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

const ConfigPanel = () => {
  const [isOpen, setIsOpen] = useState(false);

  // use shared theme state from context
  const { themeMode, setThemeMode, isDark, accentColor, setAccentColor } =
    useTheme();

  const [layout, setLayout] = useState("default");
  const [settings, setSettings] = useState({
    animations: true,
    soundEffects: false,
    autoSave: true,
  });

  const colors = [
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#10b981" },
    { name: "Purple", value: "#8b5cf6" },
    { name: "Red", value: "#ef4444" },
    { name: "Orange", value: "#f97316" },
  ];

  return (
    <>
      {/* Vertical Configuration Tab */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 p-3 rounded-l-lg shadow-lg hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors"
        >
          <div className="flex flex-col items-center gap-1">
            <Settings className="w-5 h-5 animate-spin duration-400 " />
            <span className="text-sm font-bold writing-mode-vertical">
              Configuration
            </span>
          </div>
        </button>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsOpen(false)}
          />

          {/* Sliding Panel */}
          <div
            className={`absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Configuration
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Theme Toggle */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Theme
                </h3>

                {/* Three option buttons: Light / Dark / Ancient */}
                <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setThemeMode("light")}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      themeMode === "light"
                        ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    ☀️ Light
                  </button>

                  <button
                    onClick={() => setThemeMode("dark")}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      themeMode === "dark"
                        ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    🌙 Dark
                  </button>

                  <button
                    onClick={() => setThemeMode("ancient")}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      themeMode === "ancient"
                        ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    🏺 Ancient
                  </button>
                </div>
              </div>

              {/* Layout Options */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Layout
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {["default", "compact", "wide"].map((layoutType) => (
                    <button
                      key={layoutType}
                      onClick={() => setLayout(layoutType)}
                      className={`px-3 py-2 text-xs font-medium rounded-md transition-colors capitalize ${
                        layout === layoutType
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                      }`}
                    >
                      {layoutType}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent Colors */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Accent Color
                </h3>
                <div className="grid grid-cols-5 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setAccentColor(color.value)}
                      className={`w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                        accentColor === color.value
                          ? "border-gray-800 dark:border-white ring-2 ring-offset-2 ring-gray-400 dark:ring-gray-300"
                          : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}

                  {/* A small input to set any hex (optional) */}
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="col-span-5 mt-2 w-full h-10 p-0 border-0 bg-transparent"
                    aria-label="Choose accent color"
                    style={{ appearance: "none", padding: 0 }}
                  />
                </div>
              </div>

              {/* Additional Settings */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Settings
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">🎬</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Animations
                      </span>
                    </div>
                    <ToggleSwitch
                      checked={settings.animations}
                      onChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          animations: checked,
                        }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">🔊</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Sound Effects
                      </span>
                    </div>
                    <ToggleSwitch
                      checked={settings.soundEffects}
                      onChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          soundEffects: checked,
                        }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">💾</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Auto Save
                      </span>
                    </div>
                    <ToggleSwitch
                      checked={settings.autoSave}
                      onChange={(checked) =>
                        setSettings((prev) => ({ ...prev, autoSave: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ConfigPanel;
