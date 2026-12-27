# Adds the Home Screen widget (and the focus timer's Live Activity, which lives in the same extension) to the iPhone project, on the build machine only (the committed project stays as Capacitor made it).
# Run by .github/workflows/release-native.yml after `cap sync`, only when the widget's signing secrets are set. Needs the xcodeproj gem.
#   TEAM_ID, PROFILE_NAME (the app's), WIDGET_PROFILE_NAME (the widget's)
require "xcodeproj"
require "fileutils"

root = "ios"
proj = Xcodeproj::Project.open("#{root}/App/App.xcodeproj")
app = proj.targets.find { |t| t.name == "App" } or abort "no App target"
abort "widget already added" if proj.targets.any? { |t| t.name == "GradifyWidget" }

ext = proj.new_target(:app_extension, "GradifyWidget", :ios, "15.0")
group = proj.main_group.new_group("GradifyWidget", "../Widget")
swift = group.new_file("GradifyWidget.swift")
bundle = group.new_file("GradifyWidgets.swift")
activity = group.new_file("FocusLiveActivity.swift")
# the timer's shape is one file shared with the app (already in the app target, see ios/App/App/FocusAttributes.swift)
shared = proj.files.find { |f| f.path == "FocusAttributes.swift" } or abort "FocusAttributes.swift is not in the project"
group.new_file("Info.plist")
group.new_file("Widget.entitlements")
privacy = group.new_file("PrivacyInfo.xcprivacy")
ext.add_file_references([swift, bundle, activity, shared])
ext.resources_build_phase.add_file_reference(privacy)
ext.add_system_frameworks(%w[WidgetKit SwiftUI ActivityKit])

ext.build_configurations.each do |c|
  c.build_settings.merge!(
    "PRODUCT_BUNDLE_IDENTIFIER" => "com.getgradify.app.widgets",
    "PRODUCT_NAME" => "$(TARGET_NAME)",
    "INFOPLIST_FILE" => "../Widget/Info.plist",
    "CODE_SIGN_ENTITLEMENTS" => "../Widget/Widget.entitlements",
    "SWIFT_VERSION" => "5.0", "TARGETED_DEVICE_FAMILY" => "1", "IPHONEOS_DEPLOYMENT_TARGET" => "15.0",
    "MARKETING_VERSION" => "1.0.0", "CURRENT_PROJECT_VERSION" => "1",
    "SKIP_INSTALL" => "YES", "LD_RUNPATH_SEARCH_PATHS" => "$(inherited) @executable_path/Frameworks @executable_path/../../Frameworks",
    "CODE_SIGN_STYLE" => "Manual", "DEVELOPMENT_TEAM" => ENV.fetch("TEAM_ID"),
  )
  next unless c.name == "Release"
  c.build_settings.merge!("CODE_SIGN_IDENTITY" => "Apple Distribution", "PROVISIONING_PROFILE_SPECIFIER" => ENV.fetch("WIDGET_PROFILE_NAME"))
end

# the app carries the widget inside it
app.add_dependency(ext)
embed = app.new_copy_files_build_phase("Embed Foundation Extensions")
embed.symbol_dst_subfolder_spec = :plug_ins
bf = embed.add_file_reference(ext.product_reference, true)
bf.settings = { "ATTRIBUTES" => ["RemoveHeadersOnCopy"] }
# before CocoaPods' "[CP] Embed Pods Frameworks" script: after it, Xcode reports a build cycle
res = app.build_phases.index { |ph| ph.isa == "PBXResourcesBuildPhase" }
app.build_phases.move_from(app.build_phases.index(embed), res + 1)

app.build_configurations.each do |c|
  next unless c.name == "Release"
  c.build_settings["CODE_SIGN_ENTITLEMENTS"] = "App/App.entitlements"   # unchanged; the App Group is added to it by the workflow
end
proj.save
puts "Widget target added (com.getgradify.app.widgets)"
