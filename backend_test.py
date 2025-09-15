#!/usr/bin/env python3
"""
Backend API Testing for Prompt Engineering Quiz App
Tests all API endpoints for proper functionality and response format
"""

import requests
import json
import os
from datetime import datetime

# Get the base URL from environment
# Using localhost for testing since external URL has ingress routing issues
BASE_URL = "http://localhost:3000"
API_BASE = f"{BASE_URL}/api"

def test_health_endpoint():
    """Test GET /api/health endpoint"""
    print("\n=== Testing GET /api/health ===")
    try:
        response = requests.get(f"{API_BASE}/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response Data: {json.dumps(data, indent=2)}")
            
            # Validate required fields
            required_fields = ['status', 'message', 'timestamp']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
            
            # Validate field values
            if data['status'] != 'healthy':
                print(f"❌ Expected status 'healthy', got '{data['status']}'")
                return False
                
            if 'Quiz API is running' not in data['message']:
                print(f"❌ Unexpected message: {data['message']}")
                return False
                
            # Validate timestamp format
            try:
                datetime.fromisoformat(data['timestamp'].replace('Z', '+00:00'))
                print("✅ Timestamp format is valid")
            except ValueError:
                print(f"❌ Invalid timestamp format: {data['timestamp']}")
                return False
                
            print("✅ Health endpoint test PASSED")
            return True
        else:
            print(f"❌ Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response: {e}")
        return False

def test_stats_endpoint():
    """Test GET /api/stats endpoint"""
    print("\n=== Testing GET /api/stats ===")
    try:
        response = requests.get(f"{API_BASE}/stats", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response Data: {json.dumps(data, indent=2)}")
            
            # Validate required fields
            required_fields = ['message', 'totalQuestions', 'timeLimits']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
            
            # Validate totalQuestions structure
            if not isinstance(data['totalQuestions'], dict):
                print(f"❌ totalQuestions should be an object")
                return False
                
            question_levels = ['easy', 'intermediate', 'advanced']
            for level in question_levels:
                if level not in data['totalQuestions']:
                    print(f"❌ Missing question level: {level}")
                    return False
                if not isinstance(data['totalQuestions'][level], int):
                    print(f"❌ Question count for {level} should be integer")
                    return False
            
            # Validate timeLimits structure
            if not isinstance(data['timeLimits'], dict):
                print(f"❌ timeLimits should be an object")
                return False
                
            for level in question_levels:
                if level not in data['timeLimits']:
                    print(f"❌ Missing time limit for level: {level}")
                    return False
                if not isinstance(data['timeLimits'][level], str):
                    print(f"❌ Time limit for {level} should be string")
                    return False
            
            print("✅ Stats endpoint test PASSED")
            return True
        else:
            print(f"❌ Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response: {e}")
        return False

def test_post_endpoint():
    """Test POST /api/ endpoint with sample quiz result data"""
    print("\n=== Testing POST /api/ ===")
    
    # Sample quiz result data
    sample_data = {
        "userId": "user_12345",
        "quizLevel": "intermediate",
        "score": 85,
        "totalQuestions": 20,
        "correctAnswers": 17,
        "timeSpent": "25 minutes",
        "completedAt": datetime.now().isoformat(),
        "answers": [
            {"questionId": 1, "selectedAnswer": "A", "correct": True},
            {"questionId": 2, "selectedAnswer": "B", "correct": False},
            {"questionId": 3, "selectedAnswer": "C", "correct": True}
        ]
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/", 
            json=sample_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response Data: {json.dumps(data, indent=2)}")
            
            # Validate required fields
            required_fields = ['message', 'data', 'saved', 'note']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
            
            # Validate response structure
            if data['message'] != 'Quiz result received':
                print(f"❌ Unexpected message: {data['message']}")
                return False
                
            if data['saved'] != False:
                print(f"❌ Expected saved to be False (not implemented yet)")
                return False
                
            if 'Database integration not implemented yet' not in data['note']:
                print(f"❌ Unexpected note: {data['note']}")
                return False
                
            # Validate that sent data is echoed back
            if data['data'] != sample_data:
                print(f"❌ Sent data not properly echoed back")
                return False
            
            print("✅ POST endpoint test PASSED")
            return True
        else:
            print(f"❌ Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response: {e}")
        return False

def test_invalid_endpoints():
    """Test invalid endpoints return 404 with available endpoints"""
    print("\n=== Testing Invalid Endpoints ===")
    
    invalid_endpoints = [
        "/api/invalid",
        "/api/users",
        "/api/quiz/results",
        "/api/nonexistent"
    ]
    
    all_passed = True
    
    for endpoint in invalid_endpoints:
        print(f"\nTesting invalid endpoint: {endpoint}")
        try:
            response = requests.get(f"{BASE_URL}{endpoint}", timeout=10)
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 404:
                data = response.json()
                print(f"Response Data: {json.dumps(data, indent=2)}")
                
                # Validate error response structure
                if 'error' not in data:
                    print(f"❌ Missing 'error' field in 404 response")
                    all_passed = False
                    continue
                    
                if 'availableEndpoints' not in data:
                    print(f"❌ Missing 'availableEndpoints' field in 404 response")
                    all_passed = False
                    continue
                
                # Validate available endpoints list
                expected_endpoints = ['/api/health', '/api/stats']
                if data['availableEndpoints'] != expected_endpoints:
                    print(f"❌ Unexpected available endpoints: {data['availableEndpoints']}")
                    all_passed = False
                    continue
                    
                print(f"✅ Invalid endpoint {endpoint} correctly returned 404")
            else:
                print(f"❌ Expected status 404, got {response.status_code}")
                all_passed = False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ Request failed: {e}")
            all_passed = False
        except json.JSONDecodeError as e:
            print(f"❌ Invalid JSON response: {e}")
            all_passed = False
    
    if all_passed:
        print("✅ Invalid endpoints test PASSED")
    else:
        print("❌ Invalid endpoints test FAILED")
    
    return all_passed

def test_http_methods():
    """Test unsupported HTTP methods"""
    print("\n=== Testing Unsupported HTTP Methods ===")
    
    methods_to_test = [
        ('PUT', requests.put),
        ('DELETE', requests.delete)
    ]
    
    all_passed = True
    
    for method_name, method_func in methods_to_test:
        print(f"\nTesting {method_name} method:")
        try:
            response = method_func(f"{API_BASE}/health", timeout=10)
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 405:
                data = response.json()
                print(f"Response Data: {json.dumps(data, indent=2)}")
                
                if 'message' in data and 'not implemented' in data['message']:
                    print(f"✅ {method_name} method correctly returns 405")
                else:
                    print(f"❌ Unexpected response for {method_name} method")
                    all_passed = False
            else:
                print(f"❌ Expected status 405, got {response.status_code}")
                all_passed = False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ Request failed: {e}")
            all_passed = False
        except json.JSONDecodeError as e:
            print(f"❌ Invalid JSON response: {e}")
            all_passed = False
    
    if all_passed:
        print("✅ HTTP methods test PASSED")
    else:
        print("❌ HTTP methods test FAILED")
    
    return all_passed

def main():
    """Run all backend API tests"""
    print("🚀 Starting Backend API Tests for Prompt Engineering Quiz App")
    print(f"Base URL: {BASE_URL}")
    print(f"API Base: {API_BASE}")
    
    test_results = []
    
    # Run all tests
    test_results.append(("Health Endpoint", test_health_endpoint()))
    test_results.append(("Stats Endpoint", test_stats_endpoint()))
    test_results.append(("POST Endpoint", test_post_endpoint()))
    test_results.append(("Invalid Endpoints", test_invalid_endpoints()))
    test_results.append(("HTTP Methods", test_http_methods()))
    
    # Summary
    print("\n" + "="*60)
    print("📊 TEST SUMMARY")
    print("="*60)
    
    passed = 0
    failed = 0
    
    for test_name, result in test_results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
        else:
            failed += 1
    
    print(f"\nTotal Tests: {len(test_results)}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    
    if failed == 0:
        print("\n🎉 All backend API tests PASSED!")
        return True
    else:
        print(f"\n⚠️  {failed} test(s) FAILED!")
        return False

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)