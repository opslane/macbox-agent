import XCTest

final class CounterUITests: XCTestCase {
    @MainActor
    func testIncrement() {
        let app = XCUIApplication()
        app.launch()
        let count = app.staticTexts["count"]
        XCTAssertTrue(count.waitForExistence(timeout: 5))
        XCTAssertEqual(count.label, "Count: 0")
        app.buttons["increment"].tap()
        let updated = NSPredicate(format: "label == %@", "Count: 1")
        let change = XCTNSPredicateExpectation(predicate: updated, object: count)
        XCTAssertEqual(XCTWaiter.wait(for: [change], timeout: 5), .completed)
    }
}
